<template>
  <div>
    <div class="app-container padding-10-container">
      <div v-show="multipleSelection.length === 0" class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          class="filter-item search mg_bom_20"
          :is-show-more="false"
        >
          <div slot="searchHeader" class="promotion-date flex">
            <SelectUserCom ref="SelectUserCom" @userSelect="userSelectHandle" />
            <el-input
              v-trim
              v-model="listQuery.document_name"
              class="filter-item wth_180 ml_10"
              placeholder="单据名称"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              @click="handleFilter"
            />
          </div>
        </AdvancedSearch>
        <span class="fz-m orangeColor tip">右键进入单据明细转交,可选择单条明细进行转交操作</span>
      </div>
      <!-- 表格 -->
      <el-row v-if="multipleSelection.length > 0" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="left-choose-container">
            <i class="el-icon-close cp" @click="closeFloatHeader"></i>
          </div>
          <span class="choose-text-container"
            >已选择 {{ multipleSelection.length }} 项</span
          >
          <div class="opr-button-container">
            <el-button round @click="pushNCHandle">批量转交</el-button>
          </div>
        </el-col>
      </el-row>
      <CommonTable
        ref="table"
        :height="tableHeight + 'px'"
        :total="total"
        :list="list"
        field-conf-method="GetDocumentTransfer"
        :list-loading="listLoading"
        :selection="true"
        :select-init="selectInit"
        @refresh="getList"
        @getSelectionData="SelectionChange"
        @rightMenuOperation="rightMenuOperation"
        @handleSelectionChangeAll="SelectionChange"
      />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-view"
            @click.native="transferDetails(activeTableRow)"
          >
            <span>单据明细转交</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-view"
            @click.native="transferRecord(activeTableRow)"
          >
            <span>查看转交记录</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <!-- 批量转交 -->
    <SelectUserDialog ref="SelectUserDialog" @transfer="getList"/>
    <!-- 查看转交记录 -->
    <TransferRecords ref="TransferRecords"/>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import resizableTableMixin from "@/utils/resizableTableMixin";
import {GetHandoverList} from "@/api/kolPurchase/KolPickOrder";
import SelectUserCom from "@/views/kolPurchase/DocumentTransfer/components/SelectUserCom";
import SelectUserDialog from "@/views/kolPurchase/DocumentTransfer/components/SelectUserDialog";
import TransferRecords from "@/views/kolPurchase/DocumentTransfer/components/TransferRecords";
export default {
  name: "DocumentTransfer",
  mixins: [resizableTableMixin],
  components: {
    CommonTable,
    Contextmenu,
    AdvancedSearch,
    SelectUserCom,
    SelectUserDialog,
    TransferRecords
  },
  data() {
    return {
      baseInfo: {},
      listQuery: {
        page_no: 1,
        page_size: 50,
        id: null,
        action_flag: null,
        user_name: "",
        document_name: "",
      },
      multipleSelection: [],
      field_conf: {},
      total: 0,
      list: [],
      listLoading: false,
      visibleUser: false,
      activeTableRow:{},
      userSearchId:null,
    };
  },
  methods: {
    handleFilter() {
      if (!this.listQuery.id){
        return this.$message.error('请选择用户')
      }
      this.listQuery.page_no = 1;
      this.getList();
    },
    /**
     * @description: 多选数据
     * @param {Arrary} 多选数组
     * @return {*}
     */
    SelectionChange(data) {
      this.multipleSelection = data;
    },

    /**
     * @description: 右键操作
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表方法
    getList() {
      this.listLoading = true
      this.userSearchId = this.listQuery.id
      GetHandoverList({ ...this.listQuery }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content;
          this.total = 0;
        }
      }).finally(() => {
        this.listLoading = false
      })
    },
    // 右键方法
    transferDetails(row) {
      const {user_id,query_name,doc_model,table} = row
      const userObj = {user_id,query_name,doc_model,table}
      this.$router.push({
        path: 'DocumentTransferDetails',
        query: {
          row:JSON.stringify(userObj),
          backUrl: 'DocumentTransferList'
        }
      })
    },
    // 用户选择方法
    userSelectHandle(item) {
      this.listQuery.action_flag = item.action_flag;
      this.listQuery.id = item.id;
      this.listQuery.user_name = item.user_name;
    },

    // 查看转交记录
    transferRecord(row){
      this.$refs.TransferRecords.openHandle(row);
    },

    pushNCHandle() {
      this.$refs.SelectUserDialog.openHandle(this.multipleSelection,this.userSearchId,'1');
    },
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.$refs.table.$emit("tableclearSelection", "");
    },

    // 多选条件限制
    selectInit(row, index) {
      return row.num !== 0
    },
  },
};
</script>
<style lang='scss' scoped>
.tip {
  position: absolute;
    left: 25%;
    top: 15px;
}
</style>