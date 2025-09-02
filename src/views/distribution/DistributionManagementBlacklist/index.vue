<template>
  <div class="pigget app-container">
    <div class="filter-container">
      <el-row
        type="flex"
        class="row-bg"
        justify="space-between"
      >
        <el-col :span="15">
          <div class="grid-content bg-purple">
            <el-input
              placeholder='商品编码'
              v-trim v-model='listQuery.goods_no'
              clearable
              filterable
              style="width: 180px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              placeholder='商品名称'
              v-trim v-model='listQuery.goods_name'
              clearable
              filterable
              style="width: 180px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-trim v-model="listQuery.is_available"
              clearable
              placeholder="启用状态"
              style="width:180px;"
              class="filter-item"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            >搜索</el-button>
          </div>
        </el-col>
        <el-col :span="1">
          <div class="grid-content bg-purple-light">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-plus"
              @click="newlyAdded"
            >新增</el-button>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 自定义表头 -->
    <CommonTable
      :list="list"
      :total="total"
      :height="height"
      :fieldConf="fieldConf"
      :listLoading="listLoading"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template
        slot="is_available"
        slot-scope="slotProps"
      >
        <el-tag :type="slotProps.row.is_available=='1'?'success':'danger'"> {{ slotProps.row.is_available=='1'?'启用':'未启用'}}</el-tag>
      </template>
    </CommonTable>
    <!-- 右击组件Contextmenu -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span><br />
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log
            title='操作记录'
            showType="text"
            type="product_blackList_tbl"
            detailType="product_blackList_tbl"
            :id="activeTableRow.id"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 弹窗  :label=" `[${item.goods_no }]  ${item.goods_name} `" -->
    <el-dialog
      :title="buttonStatus==0?'新增':'编辑' "
      :visible.sync="dialogAuditVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="450px"
    >
      <el-form
        ref="form"
        :model="form"
        label-width="80px"
      >
        <el-form-item
          label="商品编码"
          prop="goods_no"
        >
          <!-- <el-select v-trim v-model="editDropDown"  v-show="buttonStatus==1" disabled clearable filterable placeholder="请选择"></el-select> -->
          <el-select
          style="width:328px"
            v-trim v-model="form.goods_no"
            multiple
            filterable
            :disabled="buttonStatus==0?false:true"
            remote
            reserve-keyword
            placeholder="请选择"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              v-for="item in commodityCodeData"
              :key="item.goods_no"
              :label=" item.goods_no"
              :value="item.product_id"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="备注"
          prop="remark"
        >
          <el-input
            class="w100"
            type="textarea"
            style="width:328px"
            :autosize="{ minRows: 2, maxRows: 4}"
            v-trim v-model="form.remark"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="启用"
          v-show="buttonStatus==1"
          prop="is_available"
        >
          <el-switch
            v-trim v-model="form.is_available"
            :inactive-value="0"
            :active-value="1"
            active-color="#13ce66"
            inactive-color="#b9b8b8"
          > </el-switch>
        </el-form-item>
      </el-form>
      <div
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogAuditVisible = false">取消</el-button>
        <el-button
          type="primary"
          :loading="btnAuditLoading"
          @click.native="submit( activeTableRow )"
        >保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Api from "@/api/distributions/sellerRelationList";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
import waves from "@/directive/waves";
import { parseTime } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import Log from "@/components/Log";
export default {
  name: "distributionManagementBlacklist",
  directives: {
    waves,
  },
  components: {
    Pagination,
    Contextmenu,
    Log,
    CommonTable,
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dialogAuditVisible: false,
      options: [
        { value: "1", label: "启用" },
        { value: "0", label: "禁止" },
      ],
      tableKey: 0,
      total: 1,
      activeTableRow: {},
      listLoading: false, //加载loading
      btnAuditLoading: false,
      list: [], //列表数据
      listQuery: {
        goods_no: "",
        goods_name: "",
        is_available: "",
        page_size: 50,
        page_no: 1,
      },
      form: {
        goods_no: "",
        remark: "", //弹框留言
        is_available: "0",
      },
      // editDropDown: "",
      commodityCodeData: [], //下拉
      buttonStatus: "", //0为新增  1为编辑
      loading: false,
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime,
    // 主列表数据
    getList() {
      this.listLoading = true;
      Api.GetGoodsList(this.listQuery).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 新增下拉{
    remoteMethod(query) {
      let obj = {
        content: query,
        page_no: 1,
        page_size: 50,
      };
      Api.GetProductListBySku(obj).then((response) => {
        if (response.data.res_status_code == 0) {
          this.commodityCodeData = JSON.parse(
            JSON.stringify(response.data.res_content.data_list)
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    // 新增
    newlyAdded() {
      this.buttonStatus = 0;
      this.$nextTick(() => {
        this.dialogAuditVisible = true;
        this.form = Object.assign({}, {});
      });
    },
    // 编辑
    handleEdit(e) {
      this.buttonStatus = 1;
      this.form = JSON.parse(JSON.stringify(e));
      this.form.goods_no = [this.form.goods_no];
      this.dialogAuditVisible = true;
    },
    // 保存
    submit(e) {
      if (this.buttonStatus == 0) {
        // 新增弹窗接口参数
        this.form.goods_no = this.form.goods_no.toString();
        let newInterfaceParameters = {
          product_id_list: this.form.goods_no,
          remark: this.form.remark,
        };
        this.editPreservation(newInterfaceParameters);
      } else if (this.buttonStatus == 1) {
        // 编辑弹窗接口参数
        e.is_available = this.form.is_available;
        e.remark = this.form.remark;
        var data = [{ ...e }];
        this.CreateOrUpdate(data);
      }
    },
    // 编辑保存接口
    CreateOrUpdate(editObj) {
      this.listLoading = true;
      Api.CreateOrUpdateBlackList(editObj).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      this.dialogAuditVisible = false;
    },
    // 编辑保存接口
    editPreservation(newInterfaceParameters) {
      this.listLoading = true;
      Api.CreateBlackList(newInterfaceParameters).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      this.dialogAuditVisible = false;
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true;
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 刷新列表
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
  },
};
</script>
