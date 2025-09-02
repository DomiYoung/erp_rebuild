<template>
  <!-- 红人BD -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        class="filter-item"
        ref="advancedSearch"
        :isShowMore="false"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim v-model="listQuery.bd_type"
            clearable
            filterable
            placeholder="类型"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['CelebrityBdType']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.bd_status"
            clearable
            filterable
            placeholder="跟进状态"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['CelebrityBdStatus']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.responsible"
            clearable
            filterable
            placeholder="负责人"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in responsibleList"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.create_user_id"
            clearable
            filterable
            placeholder="创建人"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in createUserList"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
          <el-input
            v-trim v-model="listQuery.bd_no"
            clearable
            Placeholder="编号"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          ></el-input>
          <el-input
            v-trim v-model="listQuery.title"
            clearable
            Placeholder="标题"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          ></el-input>
          <el-input
            v-trim v-model="listQuery.nick_name"
            clearable
            Placeholder="红人昵称"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          ></el-input>
          <el-date-picker
            type="daterange"
            v-trim v-model="listQuery.create_time"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            start-placeholder="创建时间"
            end-placeholder="创建时间"
            @keyup.enter.native="handleFilter"
          ></el-date-picker>
          <el-date-picker
            type="daterange"
            v-trim v-model="listQuery.last_records_time"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            start-placeholder="最近跟进时间"
            end-placeholder="最近跟进时间"
            @keyup.enter.native="handleFilter"
          ></el-date-picker>
        </div>
        <div slot="searchButton" style="margin-left:10px">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          ></el-button>
          <el-button
            v-waves
            class="filter-item"
            round
            type="primary"
            @click="handleCreate"
            >新增任务</el-button
          >
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      class="lh2"
      isShowIndex
      ref="CommonTable"
      :list="list"
      :listQuery="listQuery"
      :total="total"
      :fieldConf="fieldConf"
      height="72vh"
      :listLoading="listLoading"
      @refresh="getList"
      @cellMouseEnter="cellMouseEnter"
      @cellMouseLeave="cellMouseLeave"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="title" slot-scope="slotProps">
        <span class="cp spantext" @click="handleLookBDDetail(slotProps.row)">{{
          slotProps.row.title
        }}</span>
      </template>
      <!-- 对应红人 -->
      <template slot="celebrity_name" slot-scope="slotProps">
        <!-- <span class="cp spantext" @click="handleOpenDetail(slotProps.row)">{{
          slotProps.row.celebrity_name
        }}</span> -->
        <span>{{slotProps.row.celebrity_name}}</span>
      </template>
      <!-- 最近跟进记录 -->
      <template slot="last_records" slot-scope="slotProps">
        <el-popover placement="bottom" width="500" trigger="hover">
          <div class="record-item" v-if="slotProps.row.records_list.length">
            <!-- <span>{{ slotProps.row.records_list[0] }}</span> -->
            <span style="margin-right:20px">{{
              slotProps.row.records_list[0] &&
                slotProps.row.records_list[0].follow_people_name
            }}</span>
            <span>{{
              parseTime(
                slotProps.row.records_list[0] &&
                  slotProps.row.records_list[0].follow_time
              )
            }}</span>
            <span
              v-if="
                slotProps.row.records_list[0] &&
                  slotProps.row.records_list[0].way_name
              "
              >{{ slotProps.row.records_list[0].way_name }}</span
            >
            <div
              style="margin:10px 0;"
              v-if="
                slotProps.row.records_list[0] &&
                  slotProps.row.records_list[0].content
              "
            >
              {{ slotProps.row.records_list[0].content }}
            </div>
            <div
              v-if="
                slotProps.row.records_list[0] &&
                  slotProps.row.records_list[0].file_list[0]
              "
            >
              <UploadFile
                :files="slotProps.row.records_list[0].file_list[0].file_url"
                :filenames="
                  slotProps.row.records_list[0].file_list[0].file_name
                "
                :acceptedFiles="'.jpg,.gif,.png,.xlsx,.xls'"
                :maxFiles="100"
                :isAllow="false"
                :disabled="true"
              ></UploadFile>
            </div>
          </div>
          <div class="record-item" v-else>
            暂无跟进记录
          </div>
          <span slot="reference">{{ slotProps.row.last_records }}</span>
        </el-popover>
        <el-button
          v-show="isWrite == slotProps.row.id"
          size="mini"
          type="primary"
          @click="handleWriteRecords(slotProps.row)"
          >写跟进</el-button
        >
      </template>
      <!-- 跟进状态 -->
      <template slot="bd_status_name" slot-scope="slotProps">
        <div v-if="isEditBdStatus !== slotProps.index">
          <span>{{ slotProps.row.bd_status_name }}</span>
          <i
            v-if="isEditBd == slotProps.row.id"
            class="el-icon-edit cp"
            @click="editBdStatus(slotProps.row, slotProps.index)"
          ></i>
        </div>
        <el-select
          v-else
          v-trim v-model="slotProps.row.bd_status"
          clearable
          filterable
          placeholder="跟进状态"
          @change="OnChange(slotProps.row)"
          @visible-change="onVisibleChange"
        >
          <el-option
            v-for="item in baseInfo['CelebrityBdStatus']"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </template>
      <!-- 负责人-->
      <template slot="responsible_name" slot-scope="slotProps">
        <div v-if="isEditResponsible !== slotProps.index">
          <span>{{ slotProps.row.responsible_name }}</span>
          <i
            v-if="isEditName == slotProps.row.id"
            class="el-icon-edit cp"
            @click="editResponsible(slotProps.row, slotProps.index)"
          ></i>
        </div>
        <el-select
          v-else
          v-trim v-model="slotProps.row.responsible"
          clearable
          filterable
          placeholder="负责人"
          @change="OnChange(slotProps.row)"
          @visible-change="onVisibleChange"
        >
          <el-option
            v-for="item in responsibleAllList"
            :key="item.id"
            :label="item.user_name"
            :value="item.id"
          />
        </el-select>
      </template>
      <!-- 联系人电话 -->
      <template slot="contacts_list" slot-scope="slotProps">
        <el-popover
          placement="bottom"
          width="180"
          trigger="hover"
          popper-class="popver-container"
        >
          <div>
            <div
              v-for="item in slotProps.row.contacts_list"
              :key="item.id"
              class="contancts-item"
            >
              <div class="dfx">
                <span>
                  {{ item.contacts_name }}
                </span>
                <span>
                  {{ item.role }}
                </span>
              </div>
              <div>电话: {{ item.phone }}</div>
            </div>
          </div>
          <span slot="reference">
            <span>
              {{
                slotProps.row.contacts_list[0] &&
                  slotProps.row.contacts_list[0].contacts_name
              }}
            </span>
            <span>
              {{
                slotProps.row.contacts_list[0] &&
                  slotProps.row.contacts_list[0].phone
              }}
            </span>
          </span>
        </el-popover>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-view"
          @click.native="handleLookBDDetail(activeTableRow)"
        >
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- BD任务 -->
    <BDTask ref="BDTask" :title="actionType" :objData="formPaper" @handleSuccess="handleSuccess"></BDTask>
    <!-- 写跟进 -->
    <el-dialog
      title="写跟进"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="15vh"
      width="40%"
    >
      <FllowRecord
        :bdId="bdObj.id"
        v-if="dialogFormVisible"
        @handleRefresh="handleRefresh"
      ></FllowRecord>
    </el-dialog>
  </div>
</template>

<script>
import { GetBaseData } from "@/api/common";
import {
  GetCelebrityBdList,
  GetResponsibleList,
  GetCreateUserList,
  SaveCelebrityBdTask,
  GetAllResponsibleList
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, deepClone } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import BDTask from "./components/BDTask";
import FllowRecord from "./components/FllowRecord";
import UploadFile from "@/components/UploadFile";

export default {
  name: "internetCelebrityBD",
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    BDTask,
    FllowRecord,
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
      baseInfo: {},
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      dialogFormVisible: false,
      formPaper: {},
      notice: "",
      createUserList: [],
      responsibleList: [],
      isEditBdStatus: false,
      isEditResponsible: false,
      bdObj: {},
      responsibleAllList: [],
      isWrite: false,
      isEditBd: false,
      isEditName: false,
      actionType: 0,
    };
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {},
  methods: {
    deepClone,
    parseTime,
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
      // 创建时间
      if (listQuery.create_time && listQuery.create_time.length > 0) {
        listQuery.create_time_from = listQuery.create_time[0];
        listQuery.create_time_to = listQuery.create_time[1];
      } else {
        listQuery.create_time_from = "";
        listQuery.create_time_to = "";
      }
      // 最近跟进时间
      if (
        listQuery.last_records_time &&
        listQuery.last_records_time.length > 0
      ) {
        listQuery.last_records_time_from = listQuery.last_records_time[0];
        listQuery.last_records_time_to = listQuery.last_records_time[1];
      } else {
        listQuery.last_records_time_from = "";
        listQuery.last_records_time_to = "";
      }
      GetCelebrityBdList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
          this.headerList = this.fieldConf.field_list;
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
        codetypes: "CelebrityBdStatus,CelebrityBdType,CelebrityBdWay"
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
      // 创建人列表
      await GetCreateUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.createUserList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 负责人列表
      await GetResponsibleList().then(response => {
        if (response.data.res_status_code == 0) {
          this.responsibleList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 全部负责人
      await GetAllResponsibleList({ user_name: "" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.responsibleAllList = response.data.res_content;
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
    cellMouseEnter(childProps) {
      let { row, column, cell } = childProps;
      if (column.property == "last_records") {
        this.isWrite = row.id;
      }
      if (column.property == "bd_status_name") {
        this.isEditBd = row.id;
      }
      if (column.property == "responsible_name") {
        this.isEditName = row.id;
      }
    },
    cellMouseLeave(childProps) {
      let { row, column, cell } = childProps;
      if (column.property == "last_records") {
        this.isWrite = false;
      }
      if (column.property == "bd_status_name") {
        this.isEditBd = false;
      }
      if (column.property == "responsible_name") {
        this.isEditName = false;
      }
    },
    // 新增BD任务
    handleCreate() {
      this.actionType = 0;
      this.formPaper = {};
      this.$nextTick(() => {
        this.$refs.BDTask.handleDiaOpen();
      })
    },
    // 编辑
    handleEdit(row) {
      this.actionType = 1;
      this.formPaper = row;
      this.$nextTick(() => {
        this.$refs.BDTask.handleDiaOpen();
      })
    },
    // BD详情
    handleLookBDDetail(row) {
      this.$router.push({
        path: "internetCelebrityBDDetail",
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: "internetCelebrityBD"
        }
      });
    },
    // 红人详情
    handleOpenDetail(row) {
      this.$router.push({
        path: "internetCelebrityDetail",
        query: {
          id: row.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: "internetCelebrityBD"
        }
      });
    },
    // 修改跟进状态
    editBdStatus(row, index) {
      this.isEditBdStatus = index;
      this.isChange = true;
    },
    // 修改负责人
    editResponsible(row, index) {
      this.isEditResponsible = index;
      this.isChange = true;
    },
    handleSuccess(val) {
      if (val) {
        this.getList();
      }
    },
    // 写跟进
    handleWriteRecords(row) {
      this.bdObj = Object.assign(row);
      this.dialogFormVisible = true;
    },
    handleRefresh() {
      this.dialogFormVisible = false;
      this.getList();
    },
    OnChange(row) {
      SaveCelebrityBdTask(row).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
          this.isEditBdStatus = false;
          this.isEditResponsible = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    onVisibleChange(val) {
      if (!val) {
        this.isEditBdStatus = false;
        this.isEditResponsible = false;
      }
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
};
</script>
<style lang="scss" scoped>
.record-item {
  div {
    margin-bottom: 10px;
  }
  span {
    font-size: 14px;
    color: #aaaaaa;
  }
}
.dfx {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  margin-bottom: 10px;
}

.contancts-item {
  border-bottom: 1px solid #cccccc;
  padding: 10px;
  &:last-child {
    border-bottom: none;
  }
}
/deep/ .lh2 {
  .el-table .cell > div {
    line-height: 2.5;
    span {
      line-height: 1.5;
    }
    .el-button--mini span {
      line-height: 1;
    }
  }
}
.spantext {
  color: #027db4;
}
</style>

