<template>
    <div class="app-container">
        <split-pane split="horizontal" :style="{height:height}" :default-percent='60'>
          <template slot="paneL">
              <div class="filter-container">
               <el-select v-trim v-model='listQuery.process_status' clearable filterable placeholder='系统状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in systemStateList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-input placeholder='原始单号' v-trim v-model='listQuery.tid' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                <el-input placeholder='手机' v-trim v-model='listQuery.receiver_mobile' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
                <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in shopList" :key="item.shop_id" :label="item.shop_name" :value="item.shop_id">
                  </el-option>
                </el-select>
                <el-select v-trim v-model='listQuery.status' clearable filterable placeholder='平台状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in PlatformList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-select v-trim v-model='listQuery.adjust_status' clearable filterable placeholder='客服调价' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in servicePriceList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-select v-trim v-model='listQuery.pay_status' clearable filterable placeholder='支付状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in paymentStatusList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-select v-trim v-model='listQuery.delivery_term' clearable filterable placeholder='货到付款' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in cashOnlist" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-select v-trim v-model='listQuery.refund_status' clearable filterable placeholder='退款状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                  <el-option v-for="item in RefundStatusList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
                <el-date-picker
                  type="date"
                  clearable 
                  filterable
                  v-trim v-model="listQuery.adjust_date_fr"
                  style="width: 190px;"
                  class="filter-item"
                  placeholder="调价日期起">
                </el-date-picker>
                <span style="vertical-align:super;">---</span>
                <el-date-picker
                  type="date"
                  clearable 
                  filterable
                  v-trim v-model="listQuery.adjust_date_to"
                  class="filter-item"
                  style="width: 190px;"
                  placeholder="调价日期止">
                </el-date-picker>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
                <Developing class="filter-item"  title="原始单导入"/>
              </div>
              <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" height="60%" class="tablestyle" header-cell-class-name="headerstyle">
                 <template v-for="(item,index) in field_conf.field_list">
                    <el-table-column v-if="item.field_code=='trade_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag type="danger" v-if="scope.row.trade_status==10">未确认</el-tag>
                         <el-tag v-else-if="scope.row.trade_status==20">待尾款</el-tag>
                         <el-tag v-else-if="scope.row.trade_status==30">待发货</el-tag>
                         <el-tag v-else-if="scope.row.trade_status==40">部分发货</el-tag>
                         <el-tag type="success" v-else-if="scope.row.trade_status==50">已发货</el-tag>
                         <el-tag type="success" v-else-if="scope.row.trade_status==60">已发货</el-tag>
                         <el-tag type='success' v-else-if="scope.row.trade_status==70">已完成</el-tag>
                         <el-tag type='warning' v-else-if="scope.row.trade_status==80">已退款</el-tag>
                         <el-tag type='info' v-else-if="scope.row.trade_status==90">已关闭</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='pay_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.pay_status==0">未付款</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.pay_status==1">部分付款</el-tag>
                         <el-tag type="success" v-else-if="scope.row.pay_status==2">已付款</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='delivery_term'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.delivery_term==1">款到发货</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.delivery_term==2">货到付款</el-tag>
                         <el-tag type="success" v-else-if="scope.row.delivery_term==3">分期付款</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='bad_reason'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag type="danger" v-if="scope.row.bad_reason==1">无效货品</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.bad_reason==2">货品数量不对</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.bad_reason==4">未指定仓库</el-tag>
                         <el-tag type="danger" v-else-if="scope.row.bad_reason==8">订单无货品</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='refund_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.refund_status==0">无退款</el-tag>
                         <el-tag type="info" v-else-if="scope.row.refund_status==1">申请退款</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.refund_status==2">部分退款</el-tag>
                         <el-tag type="success" v-else-if="scope.row.refund_status==3">全部退款</el-tag>
                         <span v-else></span>
                       </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='logistics_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.logistics_type==-1">自由选择</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='receiver_country'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span v-if="scope.row.receiver_country">{{scope.row.receiver_country}}</span>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='is_external'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span v-if="scope.row.is_external">{{scope.row.is_external}}</span>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='trade_from'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.trade_from==1">API抓单</el-tag>
                         <el-tag type="info" v-else-if="scope.row.trade_from==2">手工建单</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.trade_from==3">excel导入</el-tag>
                         <el-tag type="success" v-else-if="scope.row.trade_from==4">现款销售</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='process_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <el-tag v-if="scope.row.process_status==10">待递交</el-tag>
                         <el-tag type="success" v-else-if="scope.row.process_status==20">已递交</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.process_status==30">部分发货</el-tag>
                         <el-tag type="success" v-else-if="scope.row.process_status==40">已发货</el-tag>
                         <el-tag type="warning" v-else-if="scope.row.process_status==50">部分结算</el-tag>
                         <el-tag type="success" v-else-if="scope.row.process_status==60">已完成</el-tag>
                         <el-tag type="info" v-else-if="scope.row.process_status==70">已取消</el-tag>
                         <span v-else></span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='trade_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span>{{ parseTime(scope.row.trade_time) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='pay_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span>{{ parseTime(scope.row.pay_time) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='end_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span>{{ parseTime(scope.row.end_time) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='modified'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span>{{ parseTime(scope.row.modified) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-else-if="item.field_code=='created'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                         <span>{{ parseTime(scope.row.created) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column  v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                      <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                      </template>
                    </el-table-column>
                 </template>
              </el-table>
              <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
              <Contextmenu ref="menu" :offsetX="10" :offsetY="20">
                <div slot="menuList">
                  <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleSubmit(activeTableRow)">
                    <span>递交</span>
                  </el-dropdown-item>
                </div>
              </Contextmenu>
              <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList" :offsetY="30"></HeaderContextmenu>
          </template>
          <template slot="paneR">
            <div style="background:white;height:100%;">
              <ErpOriginalDetail :buyer_message="buyer_message" :remark="remark" :tid="tid"/>
            </div>
          </template>
        </split-pane>
     </div>
</template>
<script>
import {
  GetSrcTradeOrderList,
  SubmitSrcTradeOrder
} from "@/api/erpOrder"
import { GetShopList } from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import splitPane from "vue-splitpane";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Developing from "@/components/Developing";
import ErpOriginalDetail from "./components/ErpOriginalDetail"
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "erpOriginalOrder",
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    splitPane,
    Developing,
    ErpOriginalDetail
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created(){
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data(){
      return {
          tableKey: 0,
          total: 0,
          listLoading: true, //加载loading
          listQuery: {
            page_size: 50,
            page_no: 1,
            order_by: "",
            direction: "",
          }, //搜索条件
          list: [],
          activeTableRow: {},
          field_conf:{},
          tid:null, // tid
          buyer_message:'', // 买家备注
          remark:'', // 客服备注
          systemStateList:[
            {
              value:'10',
              label:'待递交'
            },
            {
              value:'20',
              label:'已递交'
            },
            {
              value:'30',
              label:'部分发货'
            },
            {
              value:'40',
              label:'已发货'
            },
            {
              value:'50',
              label:'部分结算'
            },
            {
              value:'60',
              label:'已完成'
            },
            {
              value:'70',
              label:'已取消'
            },
          ], // 系统状态
          shopList:[], // 店铺
          PlatformList:[
            {
              value:'10',
              label:'未确认'
            },
            {
              value:'20',
              label:'待尾款'
            },
            {
              value:'30',
              label:'待发货'
            },
            {
              value:'40',
              label:'部分发货'
            },
            {
              value:'50',
              label:'已发货'
            },
            {
              value:'60',
              label:'已签收'
            },
            {
              value:'70',
              label:'已完成'
            },
            {
              value:'80',
              label:'已退款'
            },
            {
              value:'90',
              label:'已关闭'
            },
          ], // 平台状态
          servicePriceList:[
            {
              value:'0',
              label:'全部'
            },
            {
              value:'1',
              label:'调高'
            },
            {
              value:'2',
              label:'调低'
            },
          ], // 客服调价
          paymentStatusList:[
            {
              value:'0',
              label:'未付款'
            },
            {
              value:'1',
              label:'部分付款'
            },
            {
              value:'2',
              label:'已付款'
            },
          ], // 支付状态
          cashOnlist:[
            {
              value:'1',
              label:'款到发货'
            },
            {
              value:'2',
              label:'货到付款'
            },
            {
              value:'3',
              label:'分期付款'
            },
          ], // 货到付款
          RefundStatusList:[
            {
              value:'0',
              label:'无退款'
            },
            {
              value:'1',
              label:'申请退款'
            },
            {
              value:'2',
              label:'部分退款'
            },
            {
              value:'3',
              label:'全部退款'
            },
          ], // 退款状态
      }
   },
   methods:{
       parseTime,
       getInfo(){
         GetShopList().then(response => {
            if (response.data.res_status_code == 0) {
              this.shopList = response.data.res_content;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
       },
      // 搜索
       handleFilter(){
         this.getList();
       },
      // 查询
      getList(){
        this.listLoading = true;
        GetSrcTradeOrderList(this.listQuery).then(response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list;
            this.field_conf = response.data.res_content.field_conf;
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
      // 右击递交按钮
      handleSubmit(row){
        SubmitSrcTradeOrder(row).then(res => {
           if(res.data.res_status_code == 0){
              this.$message({
                type:'success',
                message:'操作成功！'
              })
              this.getList();  
           }else{
              return this.$message({
                type:'error',
                message:res.data.res_message
              })
           }
        })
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
     openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
      this.tid = row.tid;// tid
      // this.tid = '671644259549884253';
      this.buyer_message = row.buyer_message; // 买家备注
      this.remark = row.remark; // 客服备注 
     },  
     openHeaderMenu(column, event) {
        this.$refs.headerMenu.openMenu(column, event);
     },
     handleDragent(newWidth, oldWidth, column, event) {
        this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    }
  }
}
</script>

<style scoped>
  .app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>