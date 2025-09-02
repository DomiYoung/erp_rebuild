  <!-- coco oak 不同 -->
<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.wdt_stock_no" placeholder="入库单/出库单" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.apply_no" placeholder="申请单号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <el-date-picker v-trim v-model="listQuery.expect_arrival_date_from" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" /> -->
      <!-- <el-date-picker v-trim v-model="listQuery.expect_arrival_date_to" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" /> -->
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.apply_status" clearable filterable placeholder="选择状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.date_from" type="date" placeholder="开始日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" />
      <el-date-picker v-trim v-model="listQuery.date_to" type="date" placeholder="结束日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-sold-out" @click="handleAllot">自动反向调拨</el-button> -->
      <el-button v-waves class="filter-item" type="primary" :disabled="betaFlag" icon="el-icon-sold-out" @click="handleAllotBeta">自动调拨</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleCstoreBack">C店调回</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleExport">供应商调拨申请</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle" @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange">
      <el-table-column label="源仓库" width="160" sortable="custom" prop="source_warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.source_warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="目标仓库" width="160" sortable="custom" prop="target_warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.target_warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申请单号" width="160" sortable="custom" prop="apply_no" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" width="750" trigger="click" @show="getGoodslist(scope.row.apply_no)">
            <div style="max-height:400px;overflow-y:auto">
              <el-table :data="detail_list">
                <el-table-column width="150" property="goods_no" label="商品编码" />
                <el-table-column width="400" property="goods_name" label="商品名称" />
                <el-table-column width="60" property="apply_num" label="申请数量" />
                <el-table-column width="60" property="allocate_num" label="审批数量" />
              </el-table>
            </div>
            <span slot="reference">
              <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px" />{{ scope.row.apply_no }}</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="申请备注" width="160" sortable="custom" :show-overflow-tooltip="true" prop="apply_memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" sortable="custom" width="80" prop="apply_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.apply_status =='00'" type="warning">已取消</el-tag>
          <el-tag v-if="scope.row.apply_status =='10'" type="primary">已申请</el-tag>
          <el-tag v-if="scope.row.apply_status =='20'" type="success ">已审批</el-tag>
          <el-tag v-if="scope.row.apply_status =='80'" type="warning ">审核失败</el-tag>
          <el-tag v-if="scope.row.apply_status =='90'" type="warning ">已驳回</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="入库状态" width="120" sortable="custom" prop="stock_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.stock_status =='11'" type="primary">生成调拨单</el-tag>
          <el-tag v-if="scope.row.stock_status =='21'" type="success">生成出库单</el-tag>
          <el-tag v-if="scope.row.stock_status =='31'" type="info">生成销售单</el-tag>
          <el-tag v-if="scope.row.stock_status =='32'" type="warning">订单推送到旺店通</el-tag>
          <el-tag v-if="scope.row.stock_status =='24' || scope.row.stock_status =='34'" type="success">已入库</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="审核备注" width="100" sortable="custom" :show-overflow-tooltip="true" prop="memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.memo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="调拨类型" width="160" sortable="custom" prop="allocate_type" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.allocate_type =='0'" type="primary">其他调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='1'" type="success">C店快速调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='2'" type="info">代发店铺芳星仓调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='3'" type="warning">代发店铺自采仓调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='4'" type="success">大仓间调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='5'" type="success">供应商调拨申请</el-tag>
          <el-tag v-if="scope.row.allocate_type =='11'" type="success">C店反向调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='12'" type="success">代发芳星仓反向调拨</el-tag>
          <el-tag v-if="scope.row.allocate_type =='13'" type="success">代发自采仓反向调拨</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="关联单号" width="200" sortable="custom" :show-overflow-tooltip="true" prop="wdt_stock_no" align="left">
        <template slot-scope="scope">
          <div v-if="scope.row.wdt_stock_no">
            <p style="margin:0" v-for="(item,index) in scope.row.wdt_stock_no.split(',')" :key="index">{{ item }}</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="申请人" width="80" sortable="custom" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="申请日期" width="160" sortable="custom" prop="create_time" align="center">
      </el-table-column>
      <el-table-column label="更新人" width="80" sortable="custom" prop="update_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="更新时间" width="160" sortable="custom" prop="update_time" align="center">
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="180" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleLink(scope.row)">明细</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="big_warehouse_allocate_apply_edit" :id="activeTableRow.apply_no" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="提示" :visible.sync="dialogVisible" :append-to-body="true" width="30%">
      <span>是否直接审批？</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button @click="handleSubmit(0)">否</el-button>
        <el-button type="primary" @click="handleSubmit(1)">是</el-button>
      </span>
    </el-dialog>
    <!-- 生成供应商调拨申请模态框 -->
    <el-dialog title="供应商调拨申请" :visible.sync="dialogExportVisible" :append-to-body="true" width="80%">
      <el-row style="margin-bottom:15px;">
        <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
      </el-row>
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="90px">
        <el-form-item label="源仓库 " prop="source_warehouse_no">
          <el-select v-trim v-model="formdata.source_warehouse_no" clearable filterable placeholder="选择仓库"
            style="width: 240px;" class="filter-item">
            <el-option v-for="item in sourceList" :key="item.warehouse_no" :label="item.warehouse_name"
              :value="item.warehouse_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="目标仓库 " prop="target_warehouse_no">
          <el-select v-trim v-model="formdata.target_warehouse_no" clearable filterable placeholder="选择仓库"
            style="width: 240px;" class="filter-item">
            <el-option v-for="item in targetList" :key="item.warehouse_no" :label="item.warehouse_name"
              :value="item.warehouse_no">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="allotList" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="源仓库" align="left" width="130" prop="source_warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.source_warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="目标仓库" align="left" width="130" prop="target_warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.target_warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" align="left" width="100" prop="goods_no">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" align="left" :show-overflow-tooltip="true" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label='源仓库存' width="100" prop='source_warehouse_num' align="right">
          <template slot-scope="scope">
            <span>{{ thousands_sep(scope.row.source_warehouse_num) }}</span>
          </template>
        </el-table-column>
        <el-table-column label='目标仓库存' width="120" prop='target_warehouse_num' align="right">
          <template slot-scope="scope">
            <span>{{ thousands_sep(scope.row.target_warehouse_num)}}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="apply_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.source_warehouse_num"
              size="mini">
            </el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleDel(scope.row,scope.$index)" icon="el-icon-delete">删除
            </el-button>
          </template>
        </el-table-column>

      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogExportVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading2" @click="submitApply('send')">生成调拨单</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="formdataN" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_url">
          <UploadFile :files="formdataN.file_url"  v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'"
            :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnLoading" @click="submitFile('sendUpload')">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  QueryInternalApplyList,
  GenerateIntelligentReturnBigWarehouseAllocation,
  QueryApplyGoodsListNew, // 新加 表格查询商品列表
  QueryAllocateApplyList, // 调拨申请列表
  GenerateIntelligentAllocationBeta, // 手动调拨
  ExportAllocateApplyList, // 导出
  CshopUnSaleGoodsReturnApply,
  ImportAllocatedData, //导入
  ManualGenerateAllocateApply, //生成调拨单
  GetSourceWarehouseList,
  GetTargetWarehouseList
} from "@/api/warehouse";
import { GetWarehouseList } from "@/api/common"
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import UploadFile from "@/components/UploadFile";

export default {
  name: "WarehouseAllocation",
  components: { Pagination, Contextmenu, Log, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      betaFlag: false, // 自动调拨
      detail_list: [], // 查看表格中单个商品列表
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        cocoOrOak: "oak",
        apply_status: "10", // 申请状态默认已申请
        date_from: "", // 开始日期
        date_to: "" // 结束日期
      }, // 搜索条件
      list: [],
      shoplist: [],
      warehouseList: [],
      formdata: {},
      formdata1: {},
      dialogTableVisible: false,
      dialogLoading: false,
      dialogExportVisible: false,
      dialogUploadVisible: false,
      status: [
        {
          label: "已取消",
          value: "00"
        },
        {
          label: "已申请",
          value: "10"
        },
        {
          label: "已审批",
          value: "20"
        },
        {
          label: "审核失败",
          value: "80"
        },
        {
          label: "已驳回",
          value: "90"
        }
      ],
      activeTableRow: {},
      dialogVisible: false,
      allotList: [],
      rules: {
        source_warehouse_no: [
          { required: true, message: "请选择源仓库", trigger: "change" }
        ],
        target_warehouse_no: [
          { required: true, message: "请选择目标仓库", trigger: "change" }
        ]
      },
      uploadrules: {
        file_url:[{required:true, message:"请上传文件", trigger:"change"}]
      },
      sourceList: [],
      targetList: [],
      formdataN: {},
      exampleFile:process.env.BASE_Download_API + "Templates/供应商仓库调拨模板.xlsx",
      btnLoading:false,
      btnLoading2:false,
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    this.defaultDate();
    this.defaultDate1();
    // 获取信息
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem("WarehouseAllocation"))) {
      this.listQuery = JSON.parse(
        sessionStorage.getItem("WarehouseAllocation")
      );
    }
    this.getList();
  },
  methods: {
    // 设置默认的日期
    defaultDate() {
      var date = new Date();
      var year = date.getFullYear();
      var month = date.getMonth() + 1;
      var strDate = date.getDate();
      if (month >= 1 && month <= 9) {
        month = "0" + month;
      }
      if (strDate >= 0 && strDate <= 9) {
        strDate = "0" + strDate;
      }
      var currentdate = year + "-" + month + "-" + strDate;
      this.listQuery.date_to = currentdate;
    },
    defaultDate1() {
      var curDate = new Date().getTime();
      var day = 30 * 24 * 3600 * 1000;
      var dateRegion = curDate - day;
      let da = new Date(dateRegion);
      var year = da.getFullYear();
      var month = da.getMonth() + 1;
      var strDate = da.getDate();
      if (month >= 1 && month <= 9) {
        month = "0" + month;
      }
      if (strDate >= 0 && strDate <= 9) {
        strDate = "0" + strDate;
      }
      var currentdate = year + "-" + month + "-" + strDate;
      this.listQuery.date_from = currentdate;
    },
    // 查看表格中单个的商品列表
    getGoodslist(apply_no) {
      QueryApplyGoodsListNew({ apply_no }).then(res => {
        if (res.data.res_status_code == 0) {
          this.detail_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem(
        "WarehouseAllocation",
        JSON.stringify(this.listQuery)
      );
      QueryAllocateApplyList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
    getInfo() {
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    parseTime(row, column) {
      if (column.property == "expect_arrival_date") {
        return parseTime(row.expect_arrival_date);
      }
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleLink(row) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "applyDetail",
        query: {
          id: row.apply_no,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: "warehouse"
        }
      });
    },
    // 手动触发自动调拨
    handleAllot() {
      GenerateIntelligentReturnBigWarehouseAllocation().then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible = false;
          this.$message({
            type: "success",
            message: "操作成功"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 手动触发自动调拨
    handleAllotBeta() {
      this.betaFlag = true;
      GenerateIntelligentAllocationBeta().then(response => {
        this.betaFlag = false;
        if (response.data.res_status_code == 0) {
          this.dialogTableVisible = false;
          this.$message({
            type: "success",
            message: "操作成功"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 导出按钮
    handleDownload() {
      ExportAllocateApplyList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //供应商调拨申请
    handleExport() {
      this.dialogExportVisible = true;
      //获取源仓库列表
      GetSourceWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.sourceList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetTargetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.targetList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    //导入按钮
    handleOpen() {
      this.dialogUploadVisible = true;
      this.formdataN = Object.assign({}, this.formdata);
    },
    changeFile(i) {
      this.$set(this.formdataN, "file_url", i);
    },
    // 确认导入
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
        this.btnLoading = true
        ImportAllocatedData({
          filePath: this.formdataN.file_url,
          source_warehouse_no: this.formdataN.source_warehouse_no,
          target_warehouse_no: this.formdataN.target_warehouse_no
        }).then(response => {
          this.btnLoading = false
          if (response.data.res_status_code == 0) {
            this.allotList = response.data.res_content;
            this.dialogUploadVisible = false
            console.log(this.allotList)
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
        }
      })
    },
    thousands_sep(num){
      if (num == null || num == "")
        return "0";
        var reg = /(\d)(?=(?:\d{3})+$)/g;
        if (reg.test(num)){
          num = num.toString().replace(reg, "$1,");
        }
        return num;            
    },
    
    // 删除
    handleDel(item,index) {
      this.allotList.splice(index,1)
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          this.btnLoading2 = true
          let form = Object.assign({},this.formdata)
          form.detail_list = this.allotList
          ManualGenerateAllocateApply(form).then(response => {
            this.btnLoading2 = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功"
              });
              this.formdata = {},
              this.formdataN = {},
              this.allotList = []
              this.dialogExportVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    // C店调回
    handleCstoreBack() {
      this.dialogVisible = true;
    },
    handleSubmit(i) {
      CshopUnSaleGoodsReturnApply({ is_approval: i }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "调回成功"
          });
          this.dialogVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      this.$message({
        type: "success",
        message: "此接口处理数据很慢，请两分钟之后再来，不要重复点击"
      });
      this.dialogVisible = false;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
// {"search":[{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shoplist","func":"GetDfShopList","label":"shop_name","value":"shop_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date_from"},{"type":"datepicker","model":"expect_arrival_date_to","placeholder":"最晚到货日期"}],"add":{"show":false,"link":""},"table":[{"label":"申请单号","prop":"apply_no","content":"apply_no","type":"text"},{"label":"店铺","prop":"shop_name","content":"shop_name","type":"text"},{"label":"最晚到货日期","prop":"expect_arrival_date","content":"expect_arrival_date","type":"time"},{"label":"申请备注","prop":"apply_memo","content":"apply_memo","type":"text"},{"label":"状态","prop":"status ","content":"status ","type":"tag","enum":[{"type":"primary","status_code":"10","status":"已申请"},{"type":"success ","status_code":"20","status":"已审批"},{"type":"warning ","status_code":"90","status":"已驳回"}]},{"label":"审核备注","prop":"memo","content":"memo","type":"text"},{"label":"申请人","prop":"create_user_name ","type":"text","content":"create_user_name "},{"label":"申请日期","prop":"create_time ","content":"create_time ","type":"time"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time ","content":"update_time ","type":"time"}],"name":"ApplyList","file":"warehouse","pagesize":"20","port":"QueryApplyList"}
</script>

