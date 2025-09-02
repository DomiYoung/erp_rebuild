<template>
  <!-- BD任务 -->
  <div>
    <el-dialog
      :title="title == 0 ? '新建BD任务' : '编辑BD任务'"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="30%"
    >
      <el-form
        class="ruleFormPaper"
        :model="formPaper"
        ref="formPaper"
        :rules="rulesPaper"
        label-width="80px"
        label-position="right"
      >
        <el-form-item label="对应红人" prop="celebrity_id">
          <el-select
            :remote-method="remoteMethod"
            remote
            reserve-keyword
            :disabled="title == 1"
            v-trim v-model="formPaper.celebrity_id"
            class="w100"
            clearable
            filterable
            placeholder="请选择对应红人"
            @change="handleInitTitle"
          >
            <el-option
              v-for="item in internetCelebrityList"
              :key="item.id"
              :label="item.nick_name"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="类型" prop="bd_type">
          <el-select
            v-trim v-model="formPaper.bd_type"
            class="w100"
            clearable
            filterable
            placeholder="请选择类型"
            @change="handleInitTitle"
          >
            <el-option
              v-for="item in baseInfo['CelebrityBdType']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="BD标题" prop="title">
          <el-input
            v-trim v-model="formPaper.title"
            placeholder="请输入BD标题"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="跟进状态" prop="bd_status">
          <el-select
            v-trim v-model="formPaper.bd_status"
            class="w100"
            clearable
            filterable
            placeholder="请选择跟进状态"
          >
            <el-option
              v-for="item in baseInfo['CelebrityBdStatus']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="负责人" prop="responsible">
          <el-select
            v-trim v-model="formPaper.responsible"
            class="w100"
            clearable
            filterable
            placeholder="请选择负责人"
          >
            <el-option
              v-for="item in responsibleList"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-trim v-model="formPaper.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入备注"
            clearable
          >
          </el-input>
        </el-form-item>
        <el-form-item label="联系人">
          <el-button
            :disabled="!formPaper.celebrity_id"
            @click="handleAddContacts"
            >添加联系人</el-button
          >
        </el-form-item>
        <el-table
          v-loading="listLoadingcc"
          :key="1"
          stripe
          :data="listcc"
          border
          fit
          highlight-current-row
          style="width: 100%;"
          height="180"
        >
          <el-table-column label="姓名" width="100" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.contacts_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="角色" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.role }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150" align="center">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="handleDeleteContacts(scope.row, scope.$index)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitSave()" :loading="loading"
          >保存</el-button
        >
      </div>
    </el-dialog>
    <!-- 联系人列表 -->
    <ContactsList
      ref="ContactsList"
      :celebrityName="celebrity_name"
      :celebrityId="formPaper.celebrity_id"
      @getContactsList="getContactsList"
    ></ContactsList>
  </div>
</template>

<script>
import _ from "lodash";
import CommonTable from "@/components/CommonTable";
import ContactsList from "../../components/ContactsList";
import {
  GetResponsibleList,
  GetAllResponsibleList,
  SaveCelebrityBdTask
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { GetCelebrityByCondition, GetBaseData } from "@/api/common";
export default {
  name: "BDTask",
  components: { CommonTable, ContactsList },
  props: {
    title: {
      type: Number || String // 0新增 1编辑
    },
    objData: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoadingcc: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //搜索条件
      listcc: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      dialogFormVisible: false,
      dialogFormVisible1: false,
      baseInfo: {},
      formPaper: {
        title: "",
        bd_type: "",
        celebrity_id: null,
        bd_status: "",
        responsible: "",
        remark: ""
      },
      rulesPaper: {
        title: [
          {
            required: true,
            message: "请输入BD标题",
            trigger: ["blur", "change"]
          }
        ],
        bd_type: [
          {
            required: true,
            message: "请选择类型",
            trigger: "change"
          }
        ],
        celebrity_id: [
          {
            required: true,
            message: "请选择对应红人",
            trigger: "change"
          }
        ],
        bd_status: [
          {
            required: true,
            message: "请选择跟进状态",
            trigger: "change"
          }
        ],
        responsible: [
          { required: true, message: '请选择负责人', trigger: 'change' }
        ]
      },
      responsibleList: [],
      internetCelebrityList: [],
      celebrity_name: "",
      loading: false,
      celebritySelectDisabled: false
    };
  },
  watch: {
    formPaper: {
      handler(val) {
        if (!this.formPaper.responsible) {
          this.$set(this.formPaper, "responsible", null);
        }
        if (val.celebrity_name && val.celebrity_id) {
          this.internetCelebrityList.push({
            id: val.celebrity_id,
            nick_name: val.celebrity_name
          });
        }
        if (val.celebrity_name) {
          this.celebrity_name = val.celebrity_name;
        } else if (val.celebrity_id) {
          let id = val.celebrity_id;
          this.internetCelebrityList.forEach(item => {
            if (item.id == id) {
              this.celebrity_name = item.nick_name;
            }
          });
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {},
  mounted() {},
  methods: {
    async getInfo() {
      await GetBaseData({
        codetypes: "CelebrityBdStatus,CelebrityBdType"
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
      // 负责人列表
      await GetAllResponsibleList({ user_name: "" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.responsibleList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInternetCelebrityList: _.debounce(function(nick_name) {
      GetCelebrityByCondition({
        nick_name
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.internetCelebrityList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    }, 600),
    remoteMethod(query) {
      if (query !== "") {
        this.getInternetCelebrityList(query);
      } else {
        this.internetCelebrityList = [];
      }
    },
    // 生成title
    handleInitTitle() {
      if(this.formPaper.celebrity_id && this.formPaper.bd_type) {
        let celebrity = this.internetCelebrityList.filter(item => item.id == this.formPaper.celebrity_id);
        let bd_type = this.baseInfo['CelebrityBdType'].filter(item => item.value == this.formPaper.bd_type);
        let title = `${celebrity[0].nick_name}的${bd_type[0].name}任务`;
        this.$set(this.formPaper, 'title', title);
      }
    },
    handleDiaOpen() {
      this.dialogFormVisible = true;
      this.getInfo();
      this.$nextTick(() => {
        if (this.title == 0) {
          this.$refs["formPaper"].resetFields();
          this.listcc = [];
        } else {
          this.formPaper = Object.assign(this.formPaper, this.objData);
          this.listcc = [...this.formPaper.contacts_list];
        }
      });
    },
    submitSave() {
      // this.$set(this.formPaper, "contacts_list", this.listcc);
      let contacts_ids = this.listcc.map(item => item.id);
      contacts_ids = contacts_ids.join(",");
      this.$set(this.formPaper, "contacts_ids", contacts_ids);
      this.$refs["formPaper"].validate(valid => {
        if (valid) {
          this.loading = true;
          SaveCelebrityBdTask(this.formPaper).then(response => {
            this.loading = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.$emit("handleSuccess", true);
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
    // 添加联系人
    handleAddContacts() {
      if (this.$refs.ContactsList) {
        this.$refs.ContactsList.handleDiaOpen();
      }
    },
    getContactsList(val) {
      let list = [...this.listcc, ...val];
      let obj = {};
      let peon = list.reduce((cur, next) => {
        obj[next.id] ? "" : (obj[next.id] = true && cur.push(next));
        return cur;
      }, []); //设置cur默认类型为数组，并且初始值为空的数组
      this.listcc = [...peon];
    },
    // 删除联系人
    handleDeleteContacts(row, index) {
      this.listcc.splice(index, 1);
    }
  }
};
</script>

<style lang="scss" scoped></style>
