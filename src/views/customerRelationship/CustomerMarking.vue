<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.label_status' filterable placeholder='打标状态' style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in label_status" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>

      <el-input placeholder='淘宝订单编号' v-trim v-model='listQuery.src_tid' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='原因' v-trim v-model='listQuery.title' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleImport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
      </el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-circle-check" :disabled="multipleSelection.length>0?false:true" @click="handleBatch">
        批量打标
      </el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40">
      </el-table-column>
      <el-table-column label='店铺名称' sortable="custom" prop='shop_name' align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='淘宝订单编号' sortable="custom" prop='src_tid' align="left" width="200">
        <template slot-scope="scope">
          <span>{{ scope.row.src_tid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='标记' sortable="custom" prop='flag_name' align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.flag_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='打标状态' sortable="custom" prop='label_status' align="center" width="100">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.label_status==0">待处理</el-tag>
          <el-tag type='success' v-if="scope.row.label_status==1">成功</el-tag>
          <el-tag type='danger' v-if="scope.row.label_status==2">失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='客户网名' sortable="custom" prop='buyer_nick' align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单来源' sortable="custom" prop='search_trade_type' align="left" width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.search_trade_type == 0">原始单号</span>
          <span v-if="scope.row.search_trade_type == 1">客户网名</span>
        </template>
      </el-table-column>
      <el-table-column label='猜测单号' sortable="custom" prop='possible_src_tid' align="left" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.possible_src_tid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原因' sortable="custom" prop='title' align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='操作人' sortable="custom" prop='update_user_name' align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-circle-check" @click.native="handleLink(activeTableRow)">
          <span>打标</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata1" :rules="rules" label-position="left" label-width="100px">
        <el-form-item label="店铺" prop="shop_no">
          <el-select class="w100" v-trim v-model='formdata1.shop_no' clearable filterable placeholder='店铺'>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标记" prop="flag_name">
          <el-select class="w100" v-trim v-model='formdata1.flag_name' clearable filterable placeholder='标记'>
            <el-option v-for="item in flagList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="原因" prop="title">
          <el-input v-trim v-model="formdata1.title" placeholder="原因"></el-input>
        </el-form-item>
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile :files="formdata1.file_path" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" :disabled="isCanSave?true:false" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetLiveTradeGiftList,
  ImportLiveTradeGiftList,
  SetLiveTradeLabel
} from "@/api/customerRelationship";
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "CustomerMarking",
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        label_status: -1
      }, //搜索条件
      list: [],
      activeTableRow: {},
      shopList: [],
      exampleFile: process.env.BASE_Download_API + "Templates/直播赠品模板.xls",
      dialogUploadVisible: false, // 导入
      formdata1: {},
      file_path: "",
      multipleSelection: [],
      label_status: [
        { label: "打标状态（全部）", value: -1 },
        { label: "待处理", value: 0 },
        { label: "成功", value: 1 },
        { label: "失败", value: 2 }
      ],
      isCanSave: false,
      flagList: [],
      rules: {
        shop_no: [{ required: true, message: "请选择店铺", trigger: "blur" }],
        flag_name: [{ required: true, message: "请选择打标", trigger: "blur" }],
        title: [{ required: true, message: "请填写原因", trigger: "blur" }],
        file_path: [{ required: true, message: "请上传文件", trigger: "blur" }]
      }
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      //   todo 修改接口
      GetLiveTradeGiftList(this.listQuery).then(response => {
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
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "quick_flag_name" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.flagList = response.data.res_content;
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
    handleImport() {
      // 导入
      this.dialogUploadVisible = true;
      this.$set(this.formdata1, "file_path", "");
    },
    changeFile(i) {
      this.$set(this.formdata1, "file_path", i);
    },
    // 上传
    submitFile() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          // 更换接口
          this.isCanSave = true;
          ImportLiveTradeGiftList(this.formdata1).then(response => {
            this.isCanSave = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogUploadVisible = false;
              this.getList();
              if (response.data.res_message) {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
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
    // 选择事件
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    // 重新打标
    handleLink() {
      this.handleMarking(this.activeTableRow.id, "single");
    },
    // 批量打标
    handleBatch() {
      let ids = [];
      this.multipleSelection.forEach(element => {
        ids.push(element.id);
      });

      this.handleMarking(ids.join(","), "batch");
    },
    handleMarking(val, type) {
      // batch 批量 single 单独
      SetLiveTradeLabel({ ids: val }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "重新打标成功"
          });
          this.getList();
          if (response.data.res_message) {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"select","placeholder":"店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"input","placeholder":"淘宝订单编号","model":"src_tid"}],"add":{"show":false,"link":""},"table":[{"label":"店铺名称","prop":"shop_name","type":"text","content":"shop_name"},{"label":"淘宝订单编号","type":"text","prop":"src_tid","content":"src_tid"},{"label":"标记","type":"text","prop":"gift_goods_no","content":"gift_goods_no"},{"label":"打标状态","type":"tag","enum":[{"type":"primary","status":"同步中","status_code":"0"},{"type":"success","status":"成功","status_code":"1"},{"type":"danger","status":"失败","status_code":"2"}],"prop":"label_status","content":"label_status"}],"name":"CustomerMarking","file":"customerRelationship","pagesize":"50","port":"","iscontextmenu":true,"isCustomize":false}
</script>

