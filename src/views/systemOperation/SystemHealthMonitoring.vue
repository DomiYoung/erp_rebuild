<template>
  <div class="app-container" v-loading="listLoading">
    <div style="padding:20px 0">
      <el-input placeholder='关键字' v-trim v-model='listQuery.monitor_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleSearch" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleSearch">查询</el-button>
    </div>
    <el-row :gutter="20">
      <el-col :xs="24" :sm="12" :md="12" :lg="8" :xl="8" :key="index1" v-for="(module_monitor, index1) in list" style="max-height: 600px;overflow-y:auto;margin-bottom: 50px;">
        <el-card class="box-card" shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>{{module_monitor.monitor_type_name}}</span>
          </div>
          <div class="container-wrapper" ref="wrapper" :key="index2" @contextmenu="openMenu(monitor)" v-for="(monitor,index2)  in module_monitor.monitor_list">
            <el-form :inline="true" :model="monitor" v-loading="monitor.loading">
              <el-row>
                <div class="flex_between_center">
                  <div>
                    <el-form-item label="名称:">
                      <span v-if="monitor.monitorInfo.monitor_name">{{monitor.monitorInfo.monitor_name}}</span>
                    </el-form-item>
                    <el-form-item label="处理类型:">
                      <span v-if="monitor.monitorInfo.business_type == 1">数据同步</span>
                      <span v-else>数据处理</span>
                    </el-form-item>
                  </div>
                  <i class="el-icon-refresh" @click="handleRefresh(monitor,index2,index1)"></i>
                </div>
              </el-row>
              <el-row>
                <el-form-item label="类型名/接口名:">
                  <span v-if="monitor.monitorInfo.method_value">{{ monitor.monitorInfo.method_value }}</span>
                </el-form-item>
              </el-row>
              <el-row>
                <el-form-item label="上次执行时间:">
                  <span>{{ parseTime(monitor.monitorInfo.last_run_time) }}</span>
                </el-form-item>
                <el-form-item label="健康等级:">
                  <!-- primary 蓝色 warning 黄色 success 绿色  danger 红色-->
                  <el-tag v-if="monitor.monitorInfo.health_level==0" type="primary" size="mini">未知</el-tag>
                  <el-tag v-if="monitor.monitorInfo.health_level==1" type="success" size="mini">健康</el-tag>
                  <el-tag v-if="monitor.monitorInfo.health_level==2" type="warning" size="mini">亚健康</el-tag>
                  <el-tag v-if="monitor.monitorInfo.health_level==3" type="danger" size="mini">异常</el-tag>
                </el-form-item>
                <el-form-item label="待处理任务数:">
                  <span>{{ monitor.monitorInfo.pending_task_num }}</span>
                </el-form-item>
              </el-row>
              <el-row>
                <el-form-item label="指标描述:">
                  <span>{{ monitor.monitorInfo.health_indicators_desc }}</span>
                </el-form-item>
                <el-form-item label="其他信息:">
                  <span>{{ monitor.monitorInfo.other_info }}</span>
                </el-form-item>
              </el-row>
            </el-form>
            <el-divider></el-divider>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <Contextmenu ref="menu">
        <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleSet(activeTableRow)">
                <span>指标配置</span>
            </el-dropdown-item>
        </div>
    </Contextmenu>
    <el-dialog title="指标配置" class="formdataLevel" :close-on-click-modal="false" :visible.sync="dialogVisible" width="600px" top="5vh" :append-to-body="true">
        <el-form class="ruleForm" :model="formdata" ref="formdata" :rules="rules" label-position="right" label-width="140px">
            <el-form-item :label="activeTableRow.monitor_type == 1 ? '执行时间正常数量' : '健康指标数量'"  prop="level1">
                <el-input  placeholder="请输入问题名称" type="number" v-trim v-model.number="formdata.level1" :min="0" style="width:90%;"></el-input>
            </el-form-item>
            <el-form-item :label="activeTableRow.monitor_type == 1 ? '执行时间异常数量' : '异常指标数量'" prop="level2">
                <el-input  :rows="3" placeholder="请输入问题现象" type="number" v-trim v-model.number="formdata.level2" :min="0" style="width:90%;"></el-input>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSave">确 定</el-button>
        </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetSystemHealthApiList,
  GetSystemHealthStatus,
  UpdateIndicators, // 指标修改
  GetIndicators, // 获取指标数量
} from "@/api/systemOperation";
import { parseTime } from "@/utils/index";
import _ from "lodash";
import waves from "@/directive/waves"; // Waves directive
import Contextmenu from "@/components/Contextmenu";
export default {
  name:"systemHealthMonitoring",
  components:{Contextmenu},
  data() {
    return {
      activeTableRow:{},
      listLoading: false,
      listQuery: {},
      list: [],
      moduleList: [],
      dialogVisible:false,
      formdata:{
        level1:'',
        level2:'',
      },
      rules:{
        level1: [{ required: true, message: '请输入数字', trigger: 'blur' }], 
        level2: [{ required: true, message: '请输入数字', trigger: 'blur' }], 
      }
    };
  },
  directives: { waves },
  mounted() {
    this.getList();
  },
  methods: {
    parseTime,
    // 右击
    openMenu(row) {
        this.$refs.menu.openMenu(row,{},{type:''});
        this.activeTableRow = row;
    },
    // 指标配置
    handleSet(){
        this.dialogVisible = true;
        this.$nextTick(() => {
          this.$refs['formdata'].resetFields();
          GetIndicators({
            id:this.activeTableRow.id,
          }).then(res => {
            if(res.data.res_status_code == 0){
              let data = res.data.res_content;
              this.formdata.level1 = data.pending_task_num_level1;
              this.formdata.level2 = data.pending_task_num_level2;
            }else{
              this.$message({
                type:'error',
                message:res.data.res_message
              })
            }
          })
        })
    },
    // 保存确定
    handleSave(){
       this.$refs['formdata'].validate((valid) => {
          if (valid) {
             UpdateIndicators({
               id:this.activeTableRow.id,
               ...this.formdata
             }).then(res => {
                if(res.data.res_status_code == 0){
                  this.$message({
                    type:'success',
                    message:'操作成功！'
                  })
                  this.dialogVisible = false;
                  this.getList();
                }else{
                  this.$message({
                    type:'error',
                    message:res.data.res_message
                  })
                }
             })
          } else {
            return false;
          }
        });
    },
    getList() {
      // this.listLoading = true;
      GetSystemHealthApiList(this.listQuery).then(async res => {
        if (res.data.res_status_code == 0) {
          this.listLoading = false;
          let apiList = res.data.res_content;
          apiList.forEach((element, index) => {
            for (let i = 0; i < element.monitor_list.length; i++) {
              let monitor = element.monitor_list[i];
              this.$set(monitor, "loading", true);
              this.$set(monitor, "monitorInfo", {
                id: 0,
                monitor_name: "0",
                monitor_type: 0,
                business_type: 0,
                method_value: "0",
                delete_status: 0,
                last_run_time: "0000-00-00T00:00:00",
                health_level: 0,
                pending_task_num: 0,
                health_indicators_type: 0,
                health_indicators: "",
                health_indicators_desc: "",
                other_info: null
              });
              this.getMonitorInfo(monitor, index, i);
              // monitor.monitorInfo = this.getMonitorInfo(monitor,index,i);
            }
          });
          // apiList.map( module_monitor => {

          // })
          this.list = apiList;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleSearch() {
      this.getList();
    },
    // 获取监控详情
    getMonitorInfo(data, index, i) {
      GetSystemHealthStatus(data).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.list[index].monitor_list[i], "loading", false);
          this.$set(
            this.list[index].monitor_list[i],
            "monitorInfo",
            res.data.res_content
          );
          // return res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleRefresh(monitor, index2, index1) {
      this.$set(this.list[index1].monitor_list[index2], "loading", true);
      GetSystemHealthStatus(monitor).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(
            this.list[index1].monitor_list[index2],
            "monitorInfo",
            res.data.res_content
          );
          this.$set(this.list[index1].monitor_list[index2], "loading", false);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
/deep/.el-form-item--mini.el-form-item {
  margin-bottom: 0;
}
/deep/.el-divider--horizontal {
  margin: 14px 0;
}

</style>
<style scoped>
.formdataLevel >>> .el-form-item--mini.el-form-item{
  margin-bottom: 18px;
}
</style>