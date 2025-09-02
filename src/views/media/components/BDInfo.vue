<template>
    <div>
        <el-dialog :title="'BD列表——'+messageRedMan" :visible.sync="dialogTableVisibleBD" :append-to-body="true" width="80%">
            <el-table v-loading="listLoadingBD" :key="0" ref="table" :data="formdataBD" border fit stripe highlight-current-row style="width: 100%; border-bottom:1px solid #EBEEF5" :height="100" header-cell-class-name="headerstyle">
                <el-table-column label='BD状态' sortable="custom" width="100" prop='bd_status' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.bd_status }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='初次接触时间' sortable="custom" width="140" prop='first_contact_time' align="left">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.first_contact_time) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='是否有签约意愿' sortable="custom" width="130" prop='have_intention' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.have_intention }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='拒绝签约原因' sortable="custom" width="180" prop='refuse_reason' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.refuse_reason }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='孵化部门内部评估' sortable="custom" width="140" prop='in_eva_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.in_eva_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='合同进展' sortable="custom" width="150" prop='con_progress_name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.con_progress_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='已交接给孵化小组' sortable="custom" width="150" prop='to_hatch_group' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.to_hatch_group }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='是否愿意来上海发展' sortable="custom" width="150" prop='will_to_sh' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.will_to_sh }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='红人诉求' sortable="custom" width="180" prop='request' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.request }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='特长爱好' sortable="custom" min-width="120" prop='skill' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.skill }}</span>
                    </template>
                </el-table-column>
            </el-table>
            <p style="margin-top:30px;color: #303133;font-size:18px;">沟通记录</p>
            <p>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCoccAdd">新增</el-button>
            </p>
            <el-table v-loading="listLoadingcc" :key="1" stripe :data="listcc" border fit highlight-current-row style="width: 100%;" height="280">
                <el-table-column label="序号" type="index" prop="id" align="center">
                </el-table-column>
                <el-table-column label="操作员" width="100" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.user_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.operation_log}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作时间" width="150" align="left" prop="operation_date_time">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.operation_date_time) }}</span>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="totalcc>0" :total="totalcc" :page.sync="listQuerycc.page_no" :limit.sync="listQuerycc.page_size" @pagination="getListcc" />
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisibleBD = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 新增沟通记录 -->
        <el-dialog title="新增沟通记录" :visible.sync="dialogVisbleCocc" :append-to-body="true" width="600px">
            <el-form class="ruleFormCocc" :model="ruleFormCocc" :rules="ruleCocc" ref="ruleCocc" label-position="right" label-width="130px">
                <el-form-item label="沟通记录" prop="last_records">
                    <el-input type="textarea" :rows="4" v-trim v-model="ruleFormCocc.last_records" placeholder="请输入沟通记录"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisbleCocc = false">取 消</el-button>
                <el-button type="primary" @click="handleSaveCocc">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>


<script>
import { AddBdTalkRecord } from "@/api/media";
import { logList } from "@/api/log";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import echarts from "echarts";
export default {
  name: "BDInfo",
  components: { Pagination },
  directives: { waves },
  props: {
    id: {
      type: [String,Number]
    }
  },
  data() {
    return {
      formdataBD: [], // 列表
      messageRedMan: "",
      idcc: "",
      dialogTableVisibleBD: false,
      listLoadingcc: false,
      dialogVisbleCocc: false,
      listQuerycc: {
        page_size: 50
      },
      listcc: [],
      totalcc: 0,
      listLoadingBD: false,
      ruleFormCocc: {
        last_records: "" // 沟通记录
      },
      ruleCocc: {
        last_records: {
          required: true,
          message: "请输入沟通记录",
          trigger: "blur"
        }
      }
    };
  },
  methods: {
    // BD列表
    handleBD(row) {
      console.log(row);
      this.formdataBD = [];
      let obj = Object.assign({}, row);
      if (obj.bd_status === "0") {
        obj.bd_status = "跟进中";
      } else if (obj.bd_status === "1") {
        obj.bd_status = "已签约";
      } else if (obj.bd_status === "2") {
        obj.bd_status = "已拒绝";
      }
      obj.to_hatch_group = obj.to_hatch_group == 1 ? "是" : "否";
      obj.have_intention = obj.have_intention == 1 ? "是" : "否";
      obj.will_to_sh = obj.will_to_sh == 1 ? "是" : "否";
      this.formdataBD.push(obj);
      this.messageRedMan = row.nick_name;
      if (this.id == "celebrity") {
        this.idcc = row.celebrity_id;
      } else {
        this.idcc = row.id;
      }
      this.dialogTableVisibleBD = true;
      this.$nextTick(() => {
        this.getListcc();
      });
    },
    // BD 沟通记录请求
    getListcc() {
      this.listLoadingcc = true;
      this.listQuerycc.operation_name = "bd_communicate";
      this.listQuerycc.key = this.idcc;
      logList(this.listQuerycc).then(response => {
        this.listLoadingcc = false;
        console.log(response.data.res_content.data_list);
        if (response.data.res_status_code == 0) {
          this.listcc = response.data.res_content.data_list;
          this.totalcc = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 新增沟通记录
    handleCoccAdd() {
      this.dialogVisbleCocc = true;
      this.$nextTick(() => {
        this.$refs["ruleCocc"].resetFields();
      });
    },
    // 沟通记录确认按钮
    handleSaveCocc() {
      this.$refs["ruleCocc"].validate(valid => {
        if (valid) {
          AddBdTalkRecord({
            last_records: this.ruleFormCocc.last_records,
            id: this.idcc
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });
              this.dialogVisbleCocc = false;
              this.getListcc();
            } else {
              return this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    parseTime
  }
};
</script>

<style scoped>
#charts {
  width: 1100px;
  height: 600px;
  margin: 0 auto;
  border: 1px solid #ccc;
}
</style>