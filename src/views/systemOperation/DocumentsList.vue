<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='单据号' v-trim v-model='listQuery.document_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.create_time' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.status' filterable placeholder='状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='来源单号' sortable="custom" prop='sourcecode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.sourcecode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='推送nc接口' width="260" sortable="custom" prop='method_name_des' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.method_name_des}}（{{scope.row.method_name}}）</span>
                </template>
            </el-table-column>
            <el-table-column label='状态' sortable="custom" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.status==0" type="primary" size="mini">待推送</el-tag>
                    <el-tag v-if="scope.row.status==1" type="success" size="mini">推送成功</el-tag>
                    <el-tag v-if="scope.row.status==-1" type="danger" size="mini">推送失败</el-tag>
                    <el-tooltip class="item" effect="dark" :content="'(转入仓与转出仓相同的转库单不需要推送到NC)'" placement="top-start">
                        <el-tag v-if="scope.row.status==2" type="primary" size="mini">无需推送</el-tag>
                    </el-tooltip>
                    <el-tag v-if="scope.row.status==10" type="primary" size="mini">待压缩处理</el-tag>
                    <el-tag v-if="scope.row.status==11" type="primary" size="mini">压缩处理中的数据</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='制单日期' sortable="custom" prop='createdate' align="left">
                <template slot-scope="scope">
                    <span class="block">{{ scope.row.createdate}}</span>
                </template>
            </el-table-column>
            <el-table-column label='公司编码' sortable="custom" prop='orgcode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.orgcode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='部门编码' sortable="custom" prop='deptcode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.deptcode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='客户编码' sortable="custom" prop='custcode' align="left">
                <template slot-scope="scope">
                    <span class="block">{{ scope.row.custcode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='开票客户编码' sortable="custom" prop='custcode' align="left">
                <template slot-scope="scope">
                    <span class="block">{{ scope.row.custcode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='价税合计(原币)' sortable="custom" prop='totalmny' align="left">
                <template slot-scope="scope">
                    <div class="flex_between_center">
                        <el-tag type="primary" size="mini">{{ scope.row.ybcurrcode}}</el-tag>
                        <span>{{ amountFormat(scope.row.totalmny)}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='渠道' width="60" sortable="custom" prop='channel' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.channel}}</span>
                </template>
            </el-table-column>
            <el-table-column label='来源销售订单或出库单号' width="170" sortable="custom" prop='ordercode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.ordercode}}</span>
                </template>
            </el-table-column>
            <el-table-column label='打包单号' width="90" sortable="custom" prop='package_sourcecode' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.package_sourcecode}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleDetail(activeTableRow)">
                    <span>单据明细</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-refresh-left" @click.native="handleInfo(activeTableRow)">
                    <span>追溯信息</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-d-arrow-left" @click.native="handleBefore(activeTableRow)">
                    <span>合并前明细订单</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="'单据明细-'+activeTableRow.sourcecode" :visible.sync="dialogDetailFormVisible" :append-to-body="true" width="95%">
            <el-row :gutter="20">
                <el-col :span="4">
                    <span class="bold fz-m">来源单号:</span>
                    <span>{{activeTableRow.sourcecode}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">推送nc接口:</span>
                    <span>{{activeTableRow.method_name_des}}（{{activeTableRow.method_name}}）</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">状态:</span>
                    <el-tag v-if="activeTableRow.status==0" type="primary" size="mini">待推送</el-tag>
                    <el-tag v-if="activeTableRow.status==1" type="success" size="mini">推送成功</el-tag>
                    <el-tag v-if="activeTableRow.status==-1" type="danger" size="mini">推送失败</el-tag>
                    <el-tooltip class="item" effect="dark" :content="'(转入仓与转出仓相同的转库单不需要推送到NC)'" placement="top-start">
                        <el-tag v-if="activeTableRow.status==2" type="primary" size="mini">无需推送</el-tag>
                    </el-tooltip>
                    <el-tag v-if="activeTableRow.status==10" type="primary" size="mini">待压缩处理</el-tag>
                    <el-tag v-if="activeTableRow.status==11" type="primary" size="mini">压缩处理中的数据</el-tag>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">制单日期:</span>
                    <span>{{activeTableRow.createdate}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">公司编码:</span>
                    <span>{{activeTableRow.orgcode}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">部门编码:</span>
                    <span>{{activeTableRow.deptcode}}</span>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="4">
                    <span class="bold fz-m">客户编码:</span>
                    <span>{{activeTableRow.custcode}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">开票客户编码:</span>
                    <span>{{activeTableRow.custcode}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">价税合计(原币):</span>
                    <el-tag type="primary" size="mini">{{ activeTableRow.ybcurrcode}}</el-tag>
                    <span>{{amountFormat(activeTableRow.totalmny)}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">渠道:</span>
                    <span>{{activeTableRow.channel}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">来源销售订单或出库单号:</span>
                    <span>{{activeTableRow.ordercode}}</span>
                </el-col>
                <el-col :span="4">
                    <span class="bold fz-m">打包单号:</span>
                    <span>{{activeTableRow.package_sourcecode}}</span>
                </el-col>
            </el-row>
            <el-table :key="2" ref="goodsList" v-loading="listLoading1" :data="detailList" border fit stripe highlight-current-row :height="500" style="width:100%" header-cell-class-name="headerstyle" @sort-change="sortChange1" :summary-method="getSummaries" show-summary>
                <el-table-column label='物料编码' width="110" sortable="custom" prop='matercode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.matercode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='仓库编码' width="85" sortable="custom" prop='cwarehousecode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.cwarehousecode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='批次号' width="110" sortable="custom" prop='vbatchcode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.vbatchcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='主数量' width="80" sortable="custom" prop='num' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='辅数量' width="80" sortable="custom" prop='nassistnum' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.nassistnum}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='币种(本币)' width="100" sortable="custom" prop='bbcurrcode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.bbcurrcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='折本汇率' width="85" sortable="custom" prop='nexchangerate' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.nexchangerate}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原币含税单价' width="110" sortable="custom" prop='ntaxprice' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.ntaxprice)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原币无税单价' width="110" sortable="custom" prop='nprice' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.nprice)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原币无税总金额' width="120" sortable="custom" prop='nmny' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.nmny)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='税率' width="70" sortable="custom" prop='taxrate' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.taxrate)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原币税额' width="85" sortable="custom" prop='ntax' align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.ntax)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='bodyid' width="85" sortable="custom" prop='bodyid' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.bodyid}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='原始id' width="85" sortable="custom" prop='ysbodyid' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.ysbodyid}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='保质期' width="85" sortable="custom" prop='dvalidate' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.dvalidate}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='收支项目' width="85" sortable="custom" prop='szxm' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.szxm}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='店铺' width="85" sortable="custom" prop='vbdef4' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.vbdef4}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='销售发票号' width="100" sortable="custom" prop='fpcode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.fpcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='中台销售发票子表id' width="150" sortable="custom" prop='fpbodyid' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.fpbodyid}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getDetailList" />
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogDetailFormVisible = false">关闭</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="'追溯信息-'+activeTableRow.sourcecode" :visible.sync="dialogInfoVisible" :append-to-body="true" width="95%">
            <treeChart v-loading="test.length==0" id='chart' name="追溯信息" :height="height-150+'px'" :width="width+'px'" :list="test" :left="'20%'" :right="'20%'" @clicktree="clickTree" />
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogInfoVisible = false">关闭</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="'合并前明细订单-'+activeTableRow.sourcecode" :visible.sync="dialogBeforeVisible" :append-to-body="true" width="95%">
            <el-table :key="3" ref="beforeList" v-loading="listLoading2" :data="beforeList" border fit stripe highlight-current-row style="width: 100%;" @row-contextmenu="openMenuDetail" @row-click="openMenuDetail" :height="500" header-cell-class-name="headerstyle">
                <el-table-column label='来源单号' sortable="custom" prop='sourcecode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.sourcecode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='推送nc接口' width="260" sortable="custom" prop='method_name_des' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.method_name_des}}（{{scope.row.method_name}}）</span>
                    </template>
                </el-table-column>
                <el-table-column label='状态' sortable="custom" prop='status' align="center">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.status==0" type="primary" size="mini">待推送</el-tag>
                        <el-tag v-if="scope.row.status==1" type="success" size="mini">推送成功</el-tag>
                        <el-tag v-if="scope.row.status==-1" type="danger" size="mini">推送失败</el-tag>
                        <el-tooltip class="item" effect="dark" :content="'(转入仓与转出仓相同的转库单不需要推送到NC)'" placement="top-start">
                            <el-tag v-if="scope.row.status==2" type="primary" size="mini">无需推送</el-tag>
                        </el-tooltip>
                        <el-tag v-if="scope.row.status==10" type="primary" size="mini">待压缩处理</el-tag>
                        <el-tag v-if="scope.row.status==11" type="primary" size="mini">压缩处理中的数据</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='制单日期' sortable="custom" prop='createdate' align="left">
                    <template slot-scope="scope">
                        <span class="block">{{ scope.row.createdate}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='公司编码' sortable="custom" prop='orgcode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.orgcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='部门编码' sortable="custom" prop='deptcode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.deptcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='客户编码' sortable="custom" prop='custcode' align="left">
                    <template slot-scope="scope">
                        <span class="block">{{ scope.row.custcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='开票客户编码' sortable="custom" prop='custcode' align="left">
                    <template slot-scope="scope">
                        <span class="block">{{ scope.row.custcode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='价税合计(原币)' sortable="custom" prop='totalmny' align="left">
                    <template slot-scope="scope">
                        <div class="flex_between_center">
                            <el-tag type="primary" size="mini">{{ scope.row.ybcurrcode}}</el-tag>
                            <span>{{ amountFormat(scope.row.totalmny)}}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label='渠道' width="60" sortable="custom" prop='channel' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.channel}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='来源销售订单或出库单号' width="170" sortable="custom" prop='ordercode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.ordercode}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='打包单号' width="90" sortable="custom" prop='package_sourcecode' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.package_sourcecode}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <Contextmenu ref="openMenuDetail" append="dialog" :offsetY="20">
                <div slot="menuList">
                    <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleDetail(activeTableRow)">
                        <span>单据明细</span>
                    </el-dropdown-item>
                </div>
            </Contextmenu>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogBeforeVisible = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import {
  SearchPostDataInfo,
  SearchPostDataDetailInfoByPostDataId,
  TtraceBackInfoByPostDataId,
  SearchUnpackPostDataInfoByPostDataId
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import treeChart from "@/components/Charts/treeChart";
export default {
  name: "documentsList",
  components: { Pagination, Contextmenu, treeChart },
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
      total1: 0,
      listLoading: true, //加载loading
      listLoading1: true,
      listLoading2: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        create_time: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
        status: 1
      }, //搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [],
      dialogDetailFormVisible: false,
      dialogInfoVisible: false,
      dialogBeforeVisible: false,
      activeTableRow: {},
      detailList: [],
      infoList: [],
      beforeList: [],
      width: window.outerWidth * 0.9,
      test: [],
      status: [
        { label: "待推送", value: 0 },
        { label: "推送成功", value: 1 },
        { label: "推送失败", value: -1 },
        { label: "无需推送", value: 2 },
        { label: "待压缩处理", value: 10 },
        { label: "压缩处理中的数据", value: 11 }
      ]
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    test1(data) {
      data.forEach(element => {
        element.name = element.document_no + element.document_type_des;
        element.children = element.lowerList;
        if (element.lowerList) {
          this.test2(element);
        }
      });
    },
    test2(element) {
      element.lowerList.forEach(a => {
        a.name = a.document_no + a.document_type_des;
        a.children = a.lowerList;
        if (a.children && a.children.length) {
          this.test2(a);
        } else {
          return 1;
        }
      });
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      SearchPostDataInfo(this.listQuery).then(response => {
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
    getInfo() {},
    //打开单据明细 弹窗
    handleDetail() {
      this.dialogDetailFormVisible = true;
      this.getDetailList();
    },
    // 打开追溯信息 弹框
    handleInfo() {
      this.dialogInfoVisible = true;
      this.getInfoList();
    },
    // 打开合并前明细订单 弹框
    handleBefore() {
      this.dialogBeforeVisible = true;
      this.getBeforeList();
    },
    clickTree(data) {
      this.$set(this.activeTableRow, "sourcecode", data.document_no);
      this.dialogDetailFormVisible = true;
      this.getDetailList();
      let listQuery = Object.assign({}, this.listQuery);
      listQuery.document_no = data.document_no;
      SearchPostDataInfo(listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.activeTableRow = response.data.res_content.data_list[0];
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDetailList() {
      this.listLoading1 = true;
      this.listQuery1.document_no = this.activeTableRow.sourcecode;
      SearchPostDataDetailInfoByPostDataId(this.listQuery1).then(response => {
        this.listLoading1 = false;
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
          if (this.$refs.goodsList) {
            this.$refs.goodsList.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfoList() {
      TtraceBackInfoByPostDataId({
        document_no: this.activeTableRow.sourcecode
      }).then(response => {
        if (response.data.res_status_code == 0) {
          let test = [];
          test.push(response.data.res_content);
          this.test = test;
          this.test1(this.test);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },

    getBeforeList() {
      this.listLoading2 = true;
      SearchUnpackPostDataInfoByPostDataId({
        document_no: this.activeTableRow.sourcecode
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.beforeList = response.data.res_content;
          this.listLoading2 = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["ntaxprice"] = data.map(item => Number(item["ntaxprice"]));
      values["nprice"] = data.map(item => Number(item["nprice"]));
      values["nmny"] = data.map(item => Number(item["nmny"]));
      values["ntax"] = data.map(item => Number(item["ntax"]));
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = "单页合计：";
          return;
        }
        switch (column.property) {
          case "ntaxprice":
            sums[index] = this.sum(values["ntaxprice"]);
            sums[index] = this.amountFormat(sums[index]);
            break;

          case "nprice":
            sums[index] = this.sum(values["nprice"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "nmny":
            sums[index] = this.sum(values["nmny"]);
            sums[index] = this.amountFormat(sums[index]);
            break;
          case "ntax":
            sums[index] = this.sum(values["ntax"]);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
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
    sortChange1(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery1.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery1.direction = "asc";
      } else {
        this.listQuery1.direction = "";
      }
      this.listQuery1.order_by = prop;
      this.getDetailList();
    },
    handleFilter1() {
      this.listQuery1.page_no = 1;
      this.getDetailList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = Object.assign({}, row);
    },
    openMenuDetail(row, column, event) {
      this.$refs.openMenuDetail.openMenu(row, column, event);
      this.activeTableRow = Object.assign({}, row);
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"单据号","model":"id"},{"placeholder":"选择月份","model":"create_time","type":"datepicker"}],"add":{"show":false,"link":""},"table":[{"label":"推送nc的web接口","prop":"method_name_des","content":"method_name_des","type":"text"},{"label":"pending_id","prop":"pending_id","content":"pending_id","type":"text"},{"label":"公司编码","prop":"orgcode","content":"orgcode","type":"text"},{"label":"来源单号","prop":"sourcecode","content":"sourcecode","type":"text"},{"label":"制单人编码","prop":"creatorcode","content":"creatorcode","type":"text"},{"label":"制单日期","type":"text","prop":"createdate","content":"createdate"},{"prop":"deptcode","content":"deptcode","type":"text","label":"部门编码"},{"prop":"custcode","content":"custcode","label":"客户编码","type":"text"},{"label":"开票客户编码","prop":"invcustcode","content":"invcustcode","type":"text"},{"prop":"ybcurrcode","content":"ybcurrcode","type":"text","label":"原币币种编码"},{"prop":"totalmny","content":"totalmny","type":"text","label":"价税合计"},{"prop":"channel","content":"channel","type":"text","label":"渠道"},{"label":"供应商编码","prop":"suppcode","content":"suppcode","type":"text"},{"label":"订单类型","prop":"ordertype","content":"ordertype","type":"text"},{"label":"发票类型","prop":"invoicetype","content":"invoicetype","type":"text"},{"label":"来源销售订单或出库单号","prop":"ordercode","content":"ordercode","type":"text"},{"prop":"outstorcode","content":"outstorcode","type":"text","label":"出库仓库编码"},{"label":"出库部门编码","prop":"outdeptcode","content":"outdeptcode","type":"text"},{"prop":"instorcode","content":"instorcode","label":"入库仓库编码","type":"text"},{"prop":"indeptcode","content":"indeptcode","type":"text","label":"入库部门编码"},{"label":"应到日期","prop":"arrivaldate","content":"arrivaldate","type":"text"},{"prop":"deliverdate","content":"deliverdate","type":"text","label":"应发日期"},{"prop":"isreturn","content":"isreturn","type":"text","label":"是否退货"},{"prop":"poinvoicecode","content":"poinvoicecode","type":"text","label":"采购发票单号"},{"label":"仓库编码","prop":"storcode","content":"storcode","type":"text"},{"prop":"billtype","content":"billtype","type":"text","label":"单据类型"},{"label":"店铺编码","prop":"vbdef4","content":"vbdef4","type":"text"},{"prop":"status","content":"status","type":"text","label":"状态"},{"prop":"package_id","content":"package_id","type":"text","label":"打包ID"}],"name":"documentsList","file":"systemOperation","pagesize":"50","port":"SearchPostDataInfo","iscontextmenu":false,"isCustomize":false}
</script>

