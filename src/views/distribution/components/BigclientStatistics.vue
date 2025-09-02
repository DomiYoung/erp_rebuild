<template>
  <div class="bigclient-statistics-wrapper">
    <div class="filter-container">
      <el-input placeholder='店铺' v-trim v-model='listQuery.seller_shop' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.salesman_id' clearable filterable placeholder='请选择业务员' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in salesman_id_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
        </el-option>
      </el-select>
      <el-date-picker type="year" placeholder='请选择年份' v-trim v-model='listQuery.cal_year' value-format="yyyy" class="filter-item" style="width: 200px;" :picker-options="pickerOptions"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" v-if="checkPermissionByMeta('handleAdd',this.$route.meta.page_functions)=='9'" @click="handleAdd">新增大客户</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-summaryHeight" :show-summary="summary" :summary-method="getSummaries" header-cell-class-name="headerstyle">
      <el-table-column fixed label='店铺' sortable="custom" prop='seller_shop' align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.seller_shop}}</span>
        </template>
      </el-table-column>
      <el-table-column label='1月' sortable="custom" prop='m1_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m1_count==0" class="hover-detail" @click="handleOrderDetail('1', scope.row.seller_shop, scope.row.cal_year+'-01', scope.row.seller_nickname, scope.row.m1_salesman_name)">{{ scope.row.m1_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m1_amount==0" class="hover-detail" @click="handleAmountDetail('1', scope.row.seller_shop, scope.row.cal_year+'-01', scope.row.seller_nickname, scope.row.m1_salesman_name)">{{ amountFormat(scope.row.m1_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m1_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='2月' sortable="custom" prop='m2_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m2_count==0" class="hover-detail" @click="handleOrderDetail('2', scope.row.seller_shop, scope.row.cal_year+'-02', scope.row.seller_nickname, scope.row.m2_salesman_name)">{{ scope.row.m2_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m2_amount==0" class="hover-detail" @click="handleAmountDetail('2', scope.row.seller_shop, scope.row.cal_year+'-02', scope.row.seller_nickname, scope.row.m2_salesman_name)">{{ amountFormat(scope.row.m2_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m2_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='3月' sortable="custom" prop='m3_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m3_count==0" class="hover-detail" @click="handleOrderDetail('3', scope.row.seller_shop, scope.row.cal_year+'-03', scope.row.seller_nickname, scope.row.m3_salesman_name)">{{ scope.row.m3_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m3_amount==0" class="hover-detail" @click="handleAmountDetail('3', scope.row.seller_shop, scope.row.cal_year+'-03', scope.row.seller_nickname, scope.row.m3_salesman_name)">{{ amountFormat(scope.row.m3_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m3_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='4月' sortable="custom" prop='m4_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m4_count==0" class="hover-detail" @click="handleOrderDetail('4', scope.row.seller_shop, scope.row.cal_year+'-04', scope.row.seller_nickname, scope.row.m4_salesman_name)">{{ scope.row.m4_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m4_amount==0" class="hover-detail" @click="handleAmountDetail('4', scope.row.seller_shop, scope.row.cal_year+'-04', scope.row.seller_nickname, scope.row.m4_salesman_name)">{{ amountFormat(scope.row.m4_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m4_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='5月' sortable="custom" prop='m5_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m5_count==0" class="hover-detail" @click="handleOrderDetail('5', scope.row.seller_shop, scope.row.cal_year+'-05', scope.row.seller_nickname, scope.row.m5_salesman_name)">{{ scope.row.m5_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m5_amount==0" class="hover-detail" @click="handleAmountDetail('5', scope.row.seller_shop, scope.row.cal_year+'-05', scope.row.seller_nickname, scope.row.m5_salesman_name)">{{ amountFormat(scope.row.m5_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m5_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='6月' sortable="custom" prop='m6_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m6_count==0" class="hover-detail" @click="handleOrderDetail('6', scope.row.seller_shop, scope.row.cal_year+'-06', scope.row.seller_nickname, scope.row.m6_salesman_name)">{{ scope.row.m6_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m6_amount==0" class="hover-detail" @click="handleAmountDetail('6', scope.row.seller_shop, scope.row.cal_year+'-06', scope.row.seller_nickname, scope.row.m6_salesman_name)">{{ amountFormat(scope.row.m6_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m6_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='7月' sortable="custom" prop='m7_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m7_count==0" class="hover-detail" @click="handleOrderDetail('7', scope.row.seller_shop, scope.row.cal_year+'-07', scope.row.seller_nickname, scope.row.m7_salesman_name)">{{ scope.row.m7_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m7_amount==0" class="hover-detail" @click="handleAmountDetail('7', scope.row.seller_shop, scope.row.cal_year+'-07', scope.row.seller_nickname, scope.row.m7_salesman_name)">{{ amountFormat(scope.row.m7_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m7_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='8月' sortable="custom" prop='m8_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m8_count==0" class="hover-detail" @click="handleOrderDetail('8', scope.row.seller_shop, scope.row.cal_year+'-08', scope.row.seller_nickname, scope.row.m8_salesman_name)">{{ scope.row.m8_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m8_amount==0" class="hover-detail" @click="handleAmountDetail('8', scope.row.seller_shop, scope.row.cal_year+'-08', scope.row.seller_nickname, scope.row.m8_salesman_name)">{{ amountFormat(scope.row.m8_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m8_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='9月' sortable="custom" prop='m9_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m9_count==0" class="hover-detail" @click="handleOrderDetail('9', scope.row.seller_shop, scope.row.cal_year+'-09', scope.row.seller_nickname, scope.row.m9_salesman_name)">{{ scope.row.m9_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m9_amount==0" class="hover-detail" @click="handleAmountDetail('9', scope.row.seller_shop, scope.row.cal_year+'-09', scope.row.seller_nickname, scope.row.m9_salesman_name)">{{ amountFormat(scope.row.m9_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m9_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='10月' sortable="custom" prop='m10_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m10_count==0" class="hover-detail" @click="handleOrderDetail('10', scope.row.seller_shop, scope.row.cal_year+'-10', scope.row.seller_nickname, scope.row.m10_salesman_name)">{{ scope.row.m10_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m10_amount==0" class="hover-detail" @click="handleAmountDetail('10', scope.row.seller_shop, scope.row.cal_year+'-10', scope.row.seller_nickname, scope.row.m10_salesman_name)">{{ amountFormat(scope.row.m10_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m10_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='11月' sortable="custom" prop='m11_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m11_count==0" class="hover-detail" @click="handleOrderDetail('11', scope.row.seller_shop, scope.row.cal_year+'-11', scope.row.seller_nickname, scope.row.m11_salesman_name)">{{ scope.row.m11_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m11_amount==0" class="hover-detail" @click="handleAmountDetail('11', scope.row.seller_shop, scope.row.cal_year+'-11', scope.row.seller_nickname, scope.row.m11_salesman_name)">{{ amountFormat(scope.row.m11_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m11_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='12月' sortable="custom" prop='m12_amount' align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.m12_count==0" class="hover-detail" @click="handleOrderDetail('12', scope.row.seller_shop, scope.row.cal_year+'-12', scope.row.seller_nickname, scope.row.m12_salesman_name)">{{ scope.row.m12_count}}</el-link></div>
          <div>销售额：<el-link :underline="false" :disabled="scope.row.m12_amount==0" class="hover-detail" @click="handleAmountDetail('12', scope.row.seller_shop, scope.row.cal_year+'-12', scope.row.seller_nickname, scope.row.m12_salesman_name)">{{ amountFormat(scope.row.m12_amount)}}</el-link></div>
          <div>业务员：{{ scope.row.m12_salesman_name}}</div>
        </template>
      </el-table-column>
      <el-table-column label='合计' sortable="custom" prop='year_amount' align="right" width="160">
        <template slot-scope="scope">
          <div>订单量：<span>{{ scope.row.year_count}}</span></div>
          <div>销售额：<span>{{ amountFormat(scope.row.year_amount)}}</span></div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)" v-if="checkPermissionByMeta('handleAdd',this.$route.meta.page_functions)=='9'" @click="handleAdd">
          <span>修改大客户</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-d-arrow-right" v-if="checkPermissionByMeta('handleAdd',this.$route.meta.page_functions)=='9'"  @click.native="handleDelete(activeTableRow)">
          <span>转为公共客户</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log showType="text" type="CustomerSalesmanRelation" :id="activeTableRow.seller_shop" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 新增/编辑大客户 -->
    <el-dialog :title="type==0? '新增大客户':'修改大客户'" :visible.sync="dialogVisible" width="600px" :append-to-body="true">
      <el-alert v-if="type==1" title="注：大客户所属业务员仅在每月1日进行修改，请知悉！" style="margin:0 0 20px 0" type="warning" show-icon></el-alert>
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="150px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="客户网名" prop="customer_id" v-if="type==0">
              <el-select v-trim v-model='ruleForm.customer_id' clearable remote :remote-method="remoteMethod" filterable placeholder='请搜索客户网名' style="width: 300px;">
                <el-option v-for="item in customer_allid_list" :key="item.id" :label="item.seller_nickname" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="店铺名" prop="seller_shop" v-else>
              <el-select v-trim v-model='ruleForm.seller_shop' clearable remote :remote-method="remoteMethod1" filterable placeholder='请搜索客户网名' style="width: 300px;">
                <el-option v-for="item in customer_allid_list1" :key="item.seller_shop" :label="item.seller_shop" :value="item.seller_shop">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="所属业务员" prop="salesman_id">
              <el-select v-trim v-model='ruleForm.salesman_id' clearable filterable placeholder='请选择业务员' style="width: 300px;">
                <el-option v-for="item in salesman_id_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 订单量详情 -->
    <el-dialog :title="month + '月订单详情'" :visible.sync="dialogOrderDetailVisible" width="1000px" :append-to-body="true">
      <el-header>
        <span class="nick-name">店铺：{{this.nickname}}</span>
        <span class="salesman-name">所属业务员：{{this.salesman_name}}</span>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleOrderDetailDownload">导出</el-button>
      </el-header>
      <el-table v-loading="listLoading1" :key="tableKey1" ref="table1" :data="orderDetailList" border fit stripe highlight-current-row style="width: 100%;" @sort-change="sortChange1" height="400" header-cell-class-name="headerstyle">
        <el-table-column fixed label='订单号' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='订单金额' sortable="custom" prop='receivable' width="180" align="right">
          <template slot-scope="scope">
            <div>{{ amountFormat(scope.row.receivable)}}</div>
          </template>
        </el-table-column>
        <el-table-column label='下单业务员' width="120" align="right">
          <template slot-scope="scope">
            <div>{{ scope.row.user_name }}</div>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="orderDetailListQuery.page_no" :limit.sync="orderDetailListQuery.page_size" @pagination="getOrderDetailList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogOrderDetailVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 销售额 -->
    <el-dialog :title="month + '月销售额详情'" :visible.sync="dialogAmountVisible" width="1000px" :append-to-body="true">
      <el-header>
        <span class="nick-name">店铺：{{this.nickname}}</span>
        <span class="salesman-name">所属业务员：{{this.salesman_name}}</span>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleAmountDetailDownload">导出</el-button>
      </el-header>
      <el-table v-loading="listLoading2" :key="tableKey2" ref="table2" :data="amountDetailList" border fit stripe highlight-current-row style="width: 100%;" @sort-change="sortChange2" height="400" header-cell-class-name="headerstyle">
        <el-table-column fixed label='品牌' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='销售额' sortable="custom" width="180" prop='trade_amount' align="right">
          <template slot-scope="scope">
            <div>{{ amountFormat(scope.row.trade_amount)}}</div>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total2>0" :total="total2" :page.sync="amountDetailListQuery.page_no" :limit.sync="amountDetailListQuery.page_size" @pagination="getAmountDetailList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAmountVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import * as distribution from "@/api/distribution";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "BigclientStatistics",
  components: { Pagination, Contextmenu, Log },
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
      tableKey1: 1,
      total1: 0,
      tableKey2: 1,
      total2: 0,
      listLoading: true, //加载loading
      listLoading1: true, //加载loading
      listLoading2: true, //加载loading
      type: 0,
      dialogVisible: false,
      dialogOrderDetailVisible: false,
      dialogAmountVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        cal_year: new Date().getFullYear().toString()
      }, // 搜索条件
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        }
      }, // 超过今年不可选
      month: 1,
      list: [], 
      activeTableRow: {},
      salesman_id_list: [],
      customer_allid_list: [],
      customer_allid_list1: [],
      ruleForm: {},
      rules: {
        seller_shop: [
          { required: true, message: "请选择客户网名", trigger: "change" }
        ],
        salesman_id: [
          { required: true, message: "请选择所属业务员", trigger: "change" }
        ]
      },
      sum_data: {},
      nickname: "",
      salesman_name: "",
      orderDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      },
      orderDetailList: [], 
      amountDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      },
      amountDetailList: [], 
      summary: false,
      summaryHeight: 0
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
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true;
      distribution.GetCustomerSalesStatistics(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.sum_data = response.data.res_content.sum_data;
          if (this.$refs.table) { 
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight=1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 获取业务员
      distribution.GetSalemanDropList().then(response => {
        if (response.data.res_status_code == 0) {
          this.salesman_id_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 新增获取所有客户网名
    async remoteMethod(query) {
      if (query !== '') {
        await distribution.GetAllCustomerDropList({ nick_name: query }).then( response => {
          if (response.data.res_status_code == 0) {
            this.customer_allid_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      }else {
        this.customer_allid_list = [];
      }
    },
    // 编辑获取所有客户网名
    async remoteMethod1(query) {
      if (query !== '') {
        await distribution.GetAllCustomerDropListForSellerShop({ nick_name: query }).then( response => {
          if (response.data.res_status_code == 0) {
            this.customer_allid_list1 = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      }else {
        this.customer_allid_list1 = [];
      }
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
        this.orderDetailListQuery.direction = "desc";
      } else if (order == "ascending") {
        this.orderDetailListQuery.direction = "asc";
      } else {
        this.orderDetailListQuery.direction = "";
      }
      this.orderDetailListQuery.order_by = prop;
      this.getOrderDetailList();
    },
    sortChange2(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.amountDetailListQuery.direction = "desc";
      } else if (order == "ascending") {
        this.amountDetailListQuery.direction = "asc";
      } else {
        this.amountDetailListQuery.direction = "";
      }
      this.amountDetailListQuery.order_by = prop;
      this.getAmountDetailList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleDownload() {
      distribution.GetCustomerSalesStatistics({...this.listQuery, export: 1}).then(res => {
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
    // 新增大客户
    handleAdd() {
      this.type = 0;
      this.ruleForm = { customer_id:"", salesman_id: "" };
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
      });
    },
    // 修改大客户
    async handleEdit() {
      this.type = 1;
      this.dialogVisible = true;
      await this.remoteMethod1(this.activeTableRow.seller_shop);
      this.$nextTick(() => {
        this.ruleForm = {};
        this.ruleForm.id = this.activeTableRow.id;
        this.$set(this.ruleForm, "seller_shop", this.activeTableRow.seller_shop);
        this.$set(this.ruleForm, "salesman_id", this.activeTableRow.salesman_id.toString());
        this.$refs["ruleForm"].resetFields();
      });
    },
    // 提交
    handleSubmit() {
      this.$refs["ruleForm"].validate(valid => {
        if(valid) {
          if(this.type == 0) { // 新增
            distribution.EditCustomerRelation(this.ruleForm).then(response => {
              if (response.data.res_status_code == 0) {
                this.dialogVisible = false;
                this.getInfo();
                this.getList();
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }else { // 编辑
            distribution.EditCustomerRelationForSellerShop({seller_shop: this.ruleForm.seller_shop, salesman_id: this.ruleForm.salesman_id}).then(response => {
              if (response.data.res_status_code == 0) {
                this.dialogVisible = false;
                this.getInfo();
                this.getList();
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }
        }else {
          return false;
        }
      })
    },
    //删除
    handleDelete() {
      this.$confirm("是否删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          distribution.DeleteCustomerRelationForSellerShop({seller_shop: this.activeTableRow.seller_shop}).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消操作"
          });
        });
    },
    // 订单量详情
    handleOrderDetail(dialogTitle, seller_shop, cal_month, nickname, salesman_name) {
      this.dialogOrderDetailVisible = true;
      this.month = dialogTitle;
      this.nickname = seller_shop;
      this.salesman_name = salesman_name;
      this.orderDetailListQuery.seller_shop = seller_shop;
      this.orderDetailListQuery.cal_month = cal_month;
      this.getOrderDetailList();
    },
    // 订单量list
    getOrderDetailList() {
      this.listLoading1 = true;
      distribution.GetCustomerMonthlyTrade(this.orderDetailListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false;
          this.orderDetailList = response.data.res_content.data_list;
          this.total1 = response.data.res_content.total_count;
          this.$nextTick(() => {
            this.$refs.table1.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 订单量详情导出
    handleOrderDetailDownload() {
      distribution.GetCustomerMonthlyTrade({...this.orderDetailListQuery, export: 1}).then(res => {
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
    // 销售额详情
    handleAmountDetail(dialogTitle, seller_shop, cal_month, nickname, salesman_name) {
      this.dialogAmountVisible = true;
      this.month = dialogTitle;
      this.nickname = seller_shop;
      this.salesman_name = salesman_name;
      this.amountDetailListQuery.seller_shop = seller_shop;
      this.amountDetailListQuery.cal_month = cal_month;
      this.getAmountDetailList();
    },
    // 销售额详情list
    getAmountDetailList() {
      this.listLoading2 = true;
      distribution.GetCustomerMonthlyTradeGroupByBrand(this.amountDetailListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading2 = false;
          this.amountDetailList = response.data.res_content.data_list;
          this.total2 = response.data.res_content.total_count;
          this.$nextTick(() => {
            this.$refs.table2.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 销售额详情导出
    handleAmountDetailDownload() {
      distribution.GetCustomerMonthlyTradeGroupByBrand({...this.amountDetailListQuery, export: 1}).then(res => {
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
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "销售额合计：";
          return;
        }
        switch (column.property) {
          case "m1_amount":
            sums[index] = this.amountFormat(this.sum_data.m1_amount)
            break;
          case "m2_amount":
            sums[index] = this.amountFormat(this.sum_data.m2_amount)
            break;
          case "m3_amount":
            sums[index] = this.amountFormat(this.sum_data.m3_amount)
            break;
          case "m4_amount":
            sums[index] = this.amountFormat(this.sum_data.m4_amount)
            break;
          case "m5_amount":
            sums[index] = this.amountFormat(this.sum_data.m5_amount)
            break;
          case "m6_amount":
            sums[index] = this.amountFormat(this.sum_data.m6_amount)
            break;
          case "m7_amount":
            sums[index] = this.amountFormat(this.sum_data.m7_amount)
            break;
          case "m8_amount":
            sums[index] = this.amountFormat(this.sum_data.m8_amount)
            break;
          case "m9_amount":
            sums[index] = this.amountFormat(this.sum_data.m9_amount)
            break;
          case "m10_amount":
            sums[index] = this.amountFormat(this.sum_data.m10_amount);
            break;
          case "m11_amount":
            sums[index] = this.amountFormat(this.sum_data.m11_amount)
            break;
          case "m12_amount":
            sums[index] = this.amountFormat(this.sum_data.m12_amount)
            break;
          case "year_amount":
            sums[index] = this.amountFormat(this.sum_data.year_amount)
            break;
          default:
            sums[index] = ""; 
            break;
        }
      });
      return sums;
    },
    amountFormat
  }
};
</script>

<style lang="scss" scoped>
  .hover-detail{
    text-decoration: underline;
    color: rgb(66, 185, 131);
    cursor: pointer;
  }
  .nick-name{
    display: inline-block;
    margin-right: 30px;
  }
  .salesman-name{
    display: inline-block;
    margin-right: 30px;
  }
</style>