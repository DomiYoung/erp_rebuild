<template>
  <!-- 联系人列表 -->
  <div>
    <el-dialog
      title="添加联系人"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="15vh"
      width="40%"
    >
      <div class="filter-container">
        <AdvancedSearch
          class="filter-item"
          ref="advancedSearch"
          :isShowMore="false"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.contacts_name"
              clearable
              Placeholder="请输入姓名"
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            ></el-input>
          </div>
          <div slot="searchButton" style="margin-left:10px">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            ></el-button>
          </div>
        </AdvancedSearch>
      </div>
      <el-table
        v-loading="listLoading"
        border
        :data="list"
        style="width: 100%;height:30vh"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="30"> </el-table-column>
        <el-table-column
          prop="contacts_name"
          label="姓名"
          width="180"
          align="center"
        >
        </el-table-column>
        <el-table-column
          prop="phone"
          label="联系电话"
          width="200"
          align="center"
        >
        </el-table-column>
        <el-table-column prop="dept" label="部门" align="center">
          <template slot-scope="scope"> </template>
        </el-table-column>
        <el-table-column prop="post" label="职务" width="100" align="center">
        </el-table-column>
        <el-table-column prop="role" label="角色" width="120" align="center">
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleCreate">新建联系人</el-button>
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitSave()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 新建联系人 -->
    <CreateContacts
      ref="CreateContacts"
      :celebrityName="celebrityName"
      :celebrityId="celebrityId"
      @handleSuccess="getList"
    ></CreateContacts>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import { GetCelebrityContactsList } from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { deepClone } from "@/utils/index";
import CreateContacts from "./CreateContacts";

export default {
  name: "ContactsList",
  components: { AdvancedSearch, CommonTable, CreateContacts },
  directives: {
    waves
  },
  props: {
    celebrityName: {
      type: String // 对应红人
    },
    celebrityId: {
      type: Number // 对应红人id
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        celebrity_id: null,
        id: null,
        bd_id: null
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      dialogFormVisible: false,
      baseInfo: {},
      multipleSelection: []
    };
  },
  created() {},
  methods: {
    handleDiaOpen() {
      this.dialogFormVisible = true;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.listQuery.page_no = 0;
      this.handleFilter();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      listQuery.celebrity_id = this.celebrityId;
      GetCelebrityContactsList({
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
    handleSelectionChange(data) {
      data && this.callbackData(data);
    },
    callbackData(data) {
      let cpData = []; // 子组件返回数据
      cpData = deepClone(data);
      this.multipleSelection = [];
      this.multipleSelection.push(...cpData);
    },
    submitSave() {
      this.dialogFormVisible = false;
      this.$emit("getContactsList", this.multipleSelection);
    },
    // 新建联系人
    handleCreate() {
      if (this.$refs.CreateContacts) {
        this.$refs.CreateContacts.handleDiaOpen();
      }
    }
  }
};
</script>
