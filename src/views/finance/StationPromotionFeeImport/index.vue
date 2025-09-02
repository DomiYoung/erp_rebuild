<!--
 * @Descripttion: 
 * @version: 
 * @Author: xixi
 * @Date: 2021-04-01 13:25:22
 * @LastEditors: xixi
 * @LastEditTime: 2021-04-01 13:25:22
-->
<template>
  <div class=" padding-10-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" :isShowMore="false" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
          <el-select v-trim v-model="listQuery.business_type" clearable filterable placeholder="请选择数据类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo['cShop_export_cost_type']" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.is_nearest" clearable filterable placeholder="请选择状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo['cShop_export_effect_type']" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker v-trim v-model="listQuery.cost_date" value-format="yyyy-MM" type="month" placeholder="账期" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          </el-date-picker>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
          </div>
          <div>
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-upload2" @click="handleCreater(1)">上传站内费用</el-button>
            <!-- <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-upload2" @click="handleCreater(2)">上传站外费用</el-button> -->
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <!-- :summaryMethod="summaryMethod" -->
    <CommonTable :list="list" :listQuery="listQuery" :total="total" :fieldConf="fieldConf" height="72vh" :listLoading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="is_nearest" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
      </template>

    </CommonTable>
    <Contextmenu ref="menu" :offsetX="10" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleDownload(activeTableRow)">
          <span>下载明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="上传" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form class="ruleFormPaper" :model="formPaper" ref="formPaper" :rules="rulesPaper" label-position="right" label-width="110px">
        <el-form-item v-if="type==1" label="店铺" prop="shop_no">
          <el-select v-trim v-model='formPaper.shop_no' class="w100" clearable filterable placeholder='请选择店铺'>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="type==1" label="数据类型" prop="business_type">
          <el-select v-trim v-model='formPaper.business_type' class="w100" clearable filterable placeholder='请选择数据类型'>
            <el-option v-for="item in baseInfo['cShop_export_cost_type']" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="记账期间" prop="cost_date">
          <el-date-picker v-trim v-model="formPaper.cost_date" style="width:100%" value-format="yyyy-MM" type="month" placeholder="账期">
          </el-date-picker>
          <span class="gray fz-s">请选择此次上传文件应计算在所属的月份</span>
        </el-form-item>
        <el-form-item label="上传" prop="file_path">
          <UploadFile :files="formPaper.file_path" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.xlsx,.xls,.csv'" :maxFiles="1" :disabled='true' @changeFileName="changeFileName" @changeFile="changeFile"></UploadFile>
          <span class="gray  fz-s">请上传店铺后台直接导出的Excel文件</span>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import { GetBaseData, GetShopByClearingShop } from "@/api/common";
import {
  GetProfitCenterSitePromotionList,
  ImportProfitCenterSite,
  CompareProfitCenterSitePromotion
} from "@/api/financialStatement/financialStatement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import UploadFile from "@/components/UploadFile";
export default {
  name: "stationPromotionFeeImport",
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    UploadFile
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      dialogFormVisible: false, //
      baseInfo: [],
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //搜索条件
      list: [],
      shopList: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      formPaper: {
        shop_no: "",
        business_type: "",
        cost_date: "",
        file_path: "",
        file_name: ""
      },
      rulesPaper: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "blur" }],
        business_type: [
          { required: true, message: "请选择数据类型", trigger: "blur" }
        ],
        cost_date: [
          { required: true, message: "请选择记账期间", trigger: "blur" }
        ],
        file_path: [{ required: true, message: "请上传文件", trigger: "blur" }]
      },
      BASE_CDN_API: process.env.BASE_CDN_API,
      type: 1, //1：站内 2：站外
      btnLoading: false
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo();
    this.getList();
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.listQuery.page_no = 0;
      this.handleFilter();
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetProfitCenterSitePromotionList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: "cShop_export_cost_type,cShop_export_effect_type"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetShopByClearingShop({
        shop_type: "Cshop,Tmall",
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },

    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },

    changeType(row) {
      let returnVal = [];
      this.baseInfo.cShop_export_effect_type &&
        this.baseInfo.cShop_export_effect_type.forEach(element => {
          if (element.value == row.is_nearest) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    changeFile(i) {
      this.formPaper.file_path = i;
    },
    changeFileName(i) {
      this.formPaper.file_name = i;
    },
    handleImport(){
      this.btnLoading = true;
      ImportProfitCenterSite(this.formPaper).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "上传成功"
          });
          this.dialogFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
        this.btnLoading = false;
      });
    },
    submitSave() {
      this.$refs["formPaper"].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          CompareProfitCenterSitePromotion(this.formPaper).then(response => {
            if (response.data.res_status_code == 0) {
              if(response.data.res_content.statue == 1){
                this.$confirm('该数据已存在数据库，重复导入将会使上一次导入数据失效，是否导入此文件?', '提示', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning'
                }).then(() => {
                  this.$set(this.formPaper, 'sync_statue', 1)
                  this.handleImport()
                }).catch(() => {
                  this.btnLoading = false;
                  this.$message({
                    type: 'info',
                    message: '已取消导入'
                  });          
                });
              }else{
                this.$set(this.formPaper, 'sync_statue', 0)
                this.handleImport()
              }
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    handleCreater(type) {
      this.dialogFormVisible = true;
      this.type = type;
      this.$nextTick(() => {
        this.$refs["formPaper"].resetFields();
      });
    },
    handleDownload(row) {
      window.open(this.BASE_CDN_API + row.file_url);
    }
  },
  //beforeCreate() {}, //生命周期 - 创建之前
  //beforeMount() {}, //生命周期 - 挂载之前
  //beforeUpdate() {}, //生命周期 - 更新之前
  //updated() {}, //生命周期 - 更新之后
  //beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {} //生命周期 - 销毁完成
  //activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style lang='scss' scoped>
/deep/ .advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>