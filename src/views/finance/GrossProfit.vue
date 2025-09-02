<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker type="date" placeholder='开始日期' v-trim v-model='listQuery.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='结束日期' v-trim v-model='listQuery.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option
                    v-for="item in warehouseList"
                    :key="item.warehouse_no"
                    :label="item.warehouse_name"
                    :value="item.warehouse_no"
                ></el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option
                    v-for="item in shopList"
                    :key="item.shop_no"
                    :label="item.shop_name"
                    :value="item.shop_no"
                ></el-option>
            </el-select>
            <el-input
                placeholder="品牌"
                v-trim v-model="listQuery.brand_name"
                clearable
                filterable
                style="width: 200px;"
                class="filter-item"
                @keyup.enter.native="handleFilter"
            />
            <el-select v-trim v-model='listQuery.statistic_type' multiple clearable filterable placeholder='统计类别' style="width:300px;" class="filter-item" @change.native="handleFilter">
                <el-option
                    v-for="item in selectList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                ></el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <!-- 2019-11-25 龙龙让写死表格中动态字段 因为后端无法地方存储field_name无法返回field_name 如因这个出现不可预知的问题，找他-->
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  @sort-change="sortChange" style="width: 100%;"  :height="height" header-cell-class-name="headerstyle">
            <template v-for="(item,index) in field_conf.field_list">
                <el-table-column v-if="item.field_code=='goods_amount'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='goods_cost'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='goods_gross_profit'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='warehouse_no'" :fixed="item.freeze_type==''?false:item.freeze_type" label='仓库号' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='warehouse_name'" :fixed="item.freeze_type==''?false:item.freeze_type" label='仓库名' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='shop_no'" :fixed="item.freeze_type==''?false:item.freeze_type" label='店铺号' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='shop_name'" :fixed="item.freeze_type==''?false:item.freeze_type" label='店铺名' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='channel_code'" :fixed="item.freeze_type==''?false:item.freeze_type" label='渠道编号' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='channel_name'" :fixed="item.freeze_type==''?false:item.freeze_type" label='渠道名称' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='brand_name'" :fixed="item.freeze_type==''?false:item.freeze_type" label='品牌' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='goods_no'" :fixed="item.freeze_type==''?false:item.freeze_type" label='商品编号' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='goods_name'" :fixed="item.freeze_type==''?false:item.freeze_type" label='商品名' :key="index" :sortable="true" :prop='item.field_code' align="left" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] }}</span>
                     </template>
                </el-table-column>     
                <el-table-column v-else-if="item.field_code=='goods_gross_profit_margin'" :fixed="item.freeze_type==''?false:item.freeze_type" label='毛利率' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                     <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code] | capitalize }}</span>
                     </template>
                </el-table-column>
                <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' align="center" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code]}}</span>
                    </template>
                </el-table-column>
            </template>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> 
    </div>
</template>
<script>
import {
   QueryGrossprofitList,
   ExportGrossprofitList
} from '@/api/finance'
import { GetBaseDataByCodetype,GetShopList,GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'grossProfit',
    components: { Pagination },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    created(){
        this.getInfo(); 
       
    },
    data(){
        return {
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            list:[], 
            field_conf:{},
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                statistic_type:[],
                start_date: parseTime(
                new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
                    "{y}-{m}-{d}"
                ),
                end_date: parseTime(
                new Date(new Date().getTime()),
                    "{y}-{m}-{d}"
                ),
            }, //搜索条件
            warehouseList:[],
            shopList:[],
            selectList:[],
        }
    },
    filters:{
        capitalize(val){
            console.log(val);
            if(!val){
                return ''; 
            }else{
                return amountFormat(val*100) + '%';
            }
        }
    },
    methods:{
        parseTime,
        amountFormat,
        getList() {
            this.listLoading = true;
            QueryGrossprofitList(this.listQuery).then(response => {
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
            })
        },
        getInfo(){
            GetBaseDataByCodetype({ codetype: "goods_gross_profit_statistics" }).then(
                response => {
                if (response.data.res_status_code == 0) {
                    this.selectList = response.data.res_content;
                    let arr = Object.assign([],this.selectList);
                    this.listQuery.statistic_type = arr.map((item) => {
                        return item.value;
                    })
                    this.getList();
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
                }
            );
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
        handleFilter(){
            this.getList();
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
        handleDownload() {
            ExportGrossprofitList({
                ...this.listQuery
            }).then(res => {
                if (res.data.res_status_code == 0) {
                    window.open(res.data.res_content);
                } else {
                this.$message({
                    type: "error",
                    message: res.data.res_message
                });
                }
            });
        }
    }
}
</script>

<style scoped>
    
</style>