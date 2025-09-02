<template>
    <div class="app-container brand">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.brand_name' clearable filterable placeholder='品牌/计划名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                </el-option>
            </el-select>
            <el-date-picker type="year" placeholder='年' v-trim v-model='listQuery.year' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-input placeholder='肤质' v-trim v-model='listQuery.skin_type' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.price_level' filterable placeholder='价位' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in optionPrice" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.type' clearable filterable placeholder='彩妆/护肤/个护' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option value="彩妆">彩妆</el-option>
                <el-option value="护肤">护肤</el-option>
                <el-option value="个护">个护</el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='品牌/计划名' sortable="custom" fixed width="150" prop='brand_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='肤质' sortable="custom" width="160" prop='skin_type' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.skin_type}}</span>
                </template>
            </el-table-column>
            <el-table-column label='价位' sortable="custom" width="130" prop='price_level' align="center">
                <template slot-scope="scope">
                    <el-rate disabled text-color="#ff9900" :max="3" :texts="textRate" show-text v-trim v-model="scope.row.price_level"></el-rate>
                </template>
            </el-table-column>
            <el-table-column label='彩妆/护肤/个护' sortable="custom" width="130" prop='type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.type}}</span>
                </template>
            </el-table-column>
            <el-table-column label='年份' sortable="custom" width="80" prop='year' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.year}}</span>
                </template>
            </el-table-column>
            <el-table-column label='1月使用/预算' sortable="custom" width="120" prop='oneUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'01',scope.row.month1)" v-if="scope.row.used1 <= scope.row.month1">{{scope.row.used1|capitalize}} / {{scope.row.month1|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'01',scope.row.month1)" v-else style="color:#E6A23C">{{scope.row.used1|capitalize}} / {{scope.row.month1|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='2月使用/预算' sortable="custom" width="120" prop='twoUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'02',scope.row.month2)" v-if="scope.row.used2 <= scope.row.month2">{{scope.row.used2|capitalize}} / {{scope.row.month2|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'02',scope.row.month2)" v-else style="color:#E6A23C">{{scope.row.used2|capitalize}} / {{scope.row.month2|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='3月使用/预算' sortable="custom" width="120" prop='threeUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'03',scope.row.month3)" v-if="scope.row.used3 <= scope.row.month3">{{scope.row.used3|capitalize}} / {{scope.row.month3|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'03',scope.row.month3)" v-else style="color:#E6A23C">{{scope.row.used3|capitalize}} / {{scope.row.month3|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='4月使用/预算' sortable="custom" width="120" prop='fourUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'04',scope.row.month4)" v-if="scope.row.used4 <= scope.row.month4">{{scope.row.used4|capitalize}} / {{scope.row.month4|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'04',scope.row.month4)" v-else style="color:#E6A23C">{{scope.row.used4|capitalize}} / {{scope.row.month4|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='5月使用/预算' sortable="custom" width="120" prop='fiveUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'05',scope.row.month5)" v-if="scope.row.used5 <= scope.row.month5">{{scope.row.used5|capitalize}} / {{scope.row.month5|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'05',scope.row.month5)" v-else style="color:#E6A23C">{{scope.row.used5|capitalize}} / {{scope.row.month5|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='6月使用/预算' sortable="custom" width="120" prop='sixUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'06',scope.row.month6)" v-if="scope.row.used6 <= scope.row.month6">{{scope.row.used6|capitalize}} / {{scope.row.month6|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'06',scope.row.month6)" v-else style="color:#E6A23C">{{scope.row.used6|capitalize}} / {{scope.row.month6|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='7月使用/预算' sortable="custom" width="120" prop='sevenUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'07',scope.row.month7)" v-if="scope.row.used7 <= scope.row.month7">{{scope.row.used7|capitalize}} / {{scope.row.month7|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'07',scope.row.month7)" v-else style="color:#E6A23C">{{scope.row.used7|capitalize}} / {{scope.row.month7|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='8月使用/预算' sortable="custom" width="120" prop='eightUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'08',scope.row.month8)" v-if="scope.row.used8 <= scope.row.month8">{{scope.row.used8|capitalize}} / {{scope.row.month8|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'08',scope.row.month8)" v-else style="color:#E6A23C">{{scope.row.used8|capitalize}} / {{scope.row.month8|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='9月使用/预算' sortable="custom" width="120" prop='nineUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'09',scope.row.month9)" v-if="scope.row.used9 <= scope.row.month9">{{scope.row.used9|capitalize}} / {{scope.row.month9|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'09',scope.row.month9)" v-else style="color:#E6A23C">{{scope.row.used9|capitalize}} / {{scope.row.month9|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='10月使用/预算' sortable="custom" width="120" prop='tenUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'10',scope.row.month10)" v-if="scope.row.used10 <= scope.row.month10">{{scope.row.used10|capitalize}} / {{scope.row.month10|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'10',scope.row.month10)" v-else style="color:#E6A23C">{{scope.row.used10|capitalize}} / {{scope.row.month10|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='11月使用/预算' sortable="custom" width="120" prop='elevenUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'11',scope.row.month11)" v-if="scope.row.used11 <= scope.row.month11">{{scope.row.used11|capitalize}} / {{scope.row.month11|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'11',scope.row.month11)" v-else style="color:#E6A23C">{{scope.row.used11|capitalize}} / {{scope.row.month11|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='12月使用/预算' sortable="custom" width="120" prop='twelveUse' align="center">
                <template slot-scope="scope">
                    <span class="tline" @click="handletLine(scope.row,'12',scope.row.month12)" v-if="scope.row.used12 <= scope.row.month12">{{scope.row.used12|capitalize}} / {{scope.row.month12|capitalize}}</span>
                    <span class="tline" @click="handletLine(scope.row,'12',scope.row.month12)" v-else style="color:#E6A23C">{{scope.row.used12|capitalize}} / {{scope.row.month12|capitalize}}</span>
                </template>
            </el-table-column>
            <el-table-column label='全年使用/预算' sortable="custom" width="120" prop='annualUse' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.use_amount <= scope.row.budget">{{scope.row.use_amount|capitalize}} / {{scope.row.budget|capitalize}}</span>
                    <span v-else style="color:#E6A23C">{{scope.row.use_amount|capitalize}} / {{scope.row.budget|capitalize}}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
                    <span>删除</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <!-- 新增和编辑的模态框 -->
        <el-dialog :title="title" :visible.sync="dialogVisible" width="1200px" :append-to-body="true">
            <el-tabs v-trim v-model="activeName" @tab-click="handleClickTab">
                <el-tab-pane label="品牌" name="first">
                    <div class="content">
                        <!-- 基础信息 -->
                        <div class="basicInfo">
                            <p class="w700">基础信息</p>
                            <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="120px">
                                <el-form-item label="品牌" prop="brand_name">
                                    <el-select :disabled="yearSeleFlag" v-trim v-model="ruleForm.brand_name" clearable filterable placeholder="请选择" style="width:40%;">
                                        <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-form>
                        </div>
                        <!-- 年月度预算信息 -->
                        <div class="budgetInfo">
                            <p class="w700">年月度预算信息</p>
                            <p v-if="yearBtnFlag">
                                <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddYearBtn">增加年度信息</el-button>
                            </p>
                            <div class="addYear mt-8" v-for="(item,index) in yearBudget" :key="item.key">
                                <el-row>
                                    <el-col style="line-height:28px;" :span="1">年：</el-col>
                                    <el-col :span="6">
                                        <el-date-picker :disabled="yearSeleFlag" style="width:100%;" type="year" placeholder='年' v-trim v-model='item.year' value-format="yyyy"></el-date-picker>
                                    </el-col>
                                    <el-col v-if="index != 0" :span="4" style="text-align:center">
                                        <el-button v-waves class="filter-item" type="danger" @click="handleDeleteYearBtn(item)">删除</el-button>
                                    </el-col>
                                </el-row>
                                <el-row :gutter="5">
                                    <el-col :span="2" v-for="a in item.month" :key="a.m">
                                        <p style="text-align:center">{{a.m}}月</p>
                                        <p>
                                            <el-input type="text" v-trim v-model.number="a.val"></el-input>
                                        </p>
                                    </el-col>
                                </el-row>
                            </div>
                        </div>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="一次性推广预算" name="second">功能暂未开放！</el-tab-pane>
            </el-tabs>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaSure">确 定</el-button>
            </span>
        </el-dialog>
        <!-- 头肩腰尾占比模态框 -->
        <el-dialog :title="'阶级占比——'+messageBrand+'（'+monthLevel+'月）'" :visible.sync="dialogVisibleTline" :append-to-body="true" width="55%">
            <el-dialog width="30%" :title="titleTline" :visible.sync="innerVisibleTline" append-to-body>
                <el-form :model="ruleFormInfo" ref="ruleFormInfo" :rules="rulesInfo" label-position="right" label-width="130px">
                    <el-form-item label="阶级" prop="level">
                        <el-select v-trim v-model="ruleFormInfo.level" style="width:100%;" :disabled="titleTlineName == 1" placeholder="请选择">
                            <el-option v-for="item in tLineList" :key="item.name" :label="item.name" :value="item.name">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="占比" prop="ratio">
                        <el-input v-trim v-model.number="ruleFormInfo.ratio">
                            <template slot="append">%</template>
                        </el-input>
                    </el-form-item>
                </el-form>
                <span slot="footer" class="dialog-footer">
                    <el-button @click="innerVisibleTline = false">取 消</el-button>
                    <el-button type="primary" @click="handleDiaSureInfo">确 定</el-button>
                </span>
            </el-dialog>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddInfoBtn">新增</el-button>
            <el-table v-loading="listLoadingTline" :key="0" ref="table" :data="formdataTline" border fit stripe highlight-current-row style="width: 100%; margin-top:10px;" :height="400" header-cell-class-name="headerstyle">
                <el-table-column label='阶级' sortable="custom" prop='level' align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.level }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='占比' sortable="custom" prop='ratio' align="center">
                    <template slot-scope="scope">
                        <span>{{ Math.floor(scope.row.ratio*100)+'%' }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='占比金额' sortable="custom" prop='ratio_amount' align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.ratio_amount<10000">{{ scope.row.ratio_amount }}</span>
                        <span v-else>{{ scope.row.ratio_amount/10000 }}万</span>
                    </template>
                </el-table-column>
                <el-table-column label='已使用' sortable="custom" prop='used_amount' align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.used_amount<10000">{{ scope.row.used_amount }}</span>
                        <span v-else>{{ scope.row.used_amount/10000 }}万</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" fixed="left" align="center" width="200" class-name="small-padding ">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEditBtnInfo(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDeleteBtnInfo(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleTline = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>

</template>

<script>
import {
  GetBrandPromotionList,
  UpdateBrandPromotionInfo,
  GetBudgetRatioListByCondition, // 品牌推广的列表查询
  UpdateBudgetRatioInfo
} from "@/api/media";
import { GetInternalBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "brandPromotion",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data() {
    return {
      activeTableRow: {},
      activeName: "first", // tab页标签名
      yearBtnFlag: true, // 增加年度信息按钮控制显示
      yearSeleFlag: false,
      yearBudget: [
        {
          year: "",
          month: [
            {
              m: "1",
              val: ""
            },
            {
              m: "2",
              val: ""
            },
            {
              m: "3",
              val: ""
            },
            {
              m: "4",
              val: ""
            },
            {
              m: "5",
              val: ""
            },
            {
              m: "6",
              val: ""
            },
            {
              m: "7",
              val: ""
            },
            {
              m: "8",
              val: ""
            },
            {
              m: "9",
              val: ""
            },
            {
              m: "10",
              val: ""
            },
            {
              m: "11",
              val: ""
            },
            {
              m: "12",
              val: ""
            }
          ],
          key: Date.now()
        }
      ],
      brandList: [],
      optionPrice: [
        {
          label: "全部（价位）",
          value: -1
        },
        {
          label: "低",
          value: 1
        },
        {
          label: "中",
          value: 2
        },
        {
          label: "高",
          value: 3
        }
      ],
      textRate: ["低", "中", "高"], // 星星的辅助文字
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        price_level: -1,
        year: parseTime(new Date(new Date().getTime()), "{y}"),
      },
      list: [],
      // 新增编辑
      dialogVisible: false,
      title: "",
      titleName: null,
      ruleForm: {
        id: null,
        brand_name: "" // 品牌名
      },
      rules: {
        brand_name: [
          { required: true, message: "请填写品牌名称", trigger: "change" }
        ]
      },
      messageBrand: "",
      // 头肩腰围占比
      dialogVisibleTline: false,
      titleTline: "", // 新增编辑
      titleTlineName: null, // 区分新增编辑
      innerVisibleTline: false,
      ruleFormInfo: {
        id: null, //id
        level: "", // 阶级
        ratio: "", // 占比
        ratio_amount: "" // 占比金额
      },
      yearLevel: "", // 当前点击的年份
      monthLevel: "", // 当前点击的月份
      budgetLevel: "", // 预算
      rulesInfo: {
        level: [{ required: true, message: "请选择阶级", trigger: "change" }]
      },
      listLoadingTline: false,
      formdataTline: [],
      tLineList: [
        {
          name: "头部"
        },
        {
          name: "肩部"
        },
        {
          name: "腰部"
        },
        {
          name: "尾部"
        }
      ] // 头肩腰尾list
    };
  },
  filters: {
    capitalize(value) {
      if (!value) {
        return "0";
      } else {
        return value >= 10000 ? value / 10000 + "万" : value;
      }
    }
  },
  methods: {
    // 新增tab页的切换d
    handleClickTab() {},
    // 增加年度信息按钮
    handleAddYearBtn() {
      let obj = {
        year: "",
        month: [
          {
            m: "1",
            val: ""
          },
          {
            m: "2",
            val: ""
          },
          {
            m: "3",
            val: ""
          },
          {
            m: "4",
            val: ""
          },
          {
            m: "5",
            val: ""
          },
          {
            m: "6",
            val: ""
          },
          {
            m: "7",
            val: ""
          },
          {
            m: "8",
            val: ""
          },
          {
            m: "9",
            val: ""
          },
          {
            m: "10",
            val: ""
          },
          {
            m: "11",
            val: ""
          },
          {
            m: "12",
            val: ""
          }
        ],
        key: Date.now()
      };
      this.yearBudget.push(obj);
    },
    // 点击删除年度信息按钮
    handleDeleteYearBtn(item) {
      let index = this.yearBudget.indexOf(item);
      if (index !== -1) {
        this.yearBudget.splice(index, 1);
      }
    },
    // 获取品牌列表
    getInfo() {
      GetInternalBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 搜索按钮
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 请求表格列表
    getList() {
      this.listLoading = true;
      GetBrandPromotionList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 排序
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
    // 新增按钮
    handleAddBtn() {
      this.title = "新增";
      this.titleName = 0;
      this.dialogVisible = true;
      this.yearBtnFlag = true;
      this.yearSeleFlag = false;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields(); // 打开之前清空一次
        this.ruleForm.id = 0;
        this.yearBudget = [
          {
            year: "",
            month: [
              {
                m: "1",
                val: ""
              },
              {
                m: "2",
                val: ""
              },
              {
                m: "3",
                val: ""
              },
              {
                m: "4",
                val: ""
              },
              {
                m: "5",
                val: ""
              },
              {
                m: "6",
                val: ""
              },
              {
                m: "7",
                val: ""
              },
              {
                m: "8",
                val: ""
              },
              {
                m: "9",
                val: ""
              },
              {
                m: "10",
                val: ""
              },
              {
                m: "11",
                val: ""
              },
              {
                m: "12",
                val: ""
              }
            ],
            key: Date.now()
          }
        ];
      });
    },
    // 编辑按钮
    handleEditBtn(row) {
      let rowData = Object.assign({}, row);
      this.title = "编辑";
      this.titleName = 1;
      this.dialogVisible = true;
      this.yearBtnFlag = false;
      this.yearSeleFlag = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields(); // 打开之前清空一次
        this.ruleForm.id = rowData.id;
        this.ruleForm.brand_name = rowData.brand_name;
        // 赋值年度推广预算的值
        this.yearBudget = [
          {
            year: rowData.year,
            month: [
              {
                m: "1",
                val: rowData.month1
              },
              {
                m: "2",
                val: rowData.month2
              },
              {
                m: "3",
                val: rowData.month3
              },
              {
                m: "4",
                val: rowData.month4
              },
              {
                m: "5",
                val: rowData.month5
              },
              {
                m: "6",
                val: rowData.month6
              },
              {
                m: "7",
                val: rowData.month7
              },
              {
                m: "8",
                val: rowData.month8
              },
              {
                m: "9",
                val: rowData.month9
              },
              {
                m: "10",
                val: rowData.month10
              },
              {
                m: "11",
                val: rowData.month11
              },
              {
                m: "12",
                val: rowData.month12
              }
            ],
            key: Date.now()
          }
        ];
      });
    },
    // 新增编辑确定按钮
    handleDiaSure() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          // 年月度信息必须全部填写完毕
          let flag = true;
          let zflag = true;
          let temp = [];
          let year_tbl = []; // 传参使用
          this.yearBudget.forEach(item => {
            let obj_tbl = {};
            if (!item.year) {
              flag = false;
            } else {
              temp.push(item.year);
              obj_tbl.year = item.year;
            }
            item.month.forEach((a, b) => {
              if (a.val === "") {
                flag = false;
              } else {
                obj_tbl["month" + (b + 1)] = a.val;
              }
            });
            year_tbl.push(obj_tbl);
          });
          if (!flag) {
            return this.$message({
              type: "error",
              message: "请完善年度信息中的所有信息！"
            });
          }
          // 判断年份是否选择的是一致的
          let nary = temp.sort();
          for (let i = 0; i < temp.length; i++) {
            if (nary[i] == nary[i + 1]) {
              zflag = false;
            }
          }
          if (!zflag) {
            return this.$message({
              type: "error",
              message: "每条信息所选年份不能相同！"
            });
          }
          // 参数传递
          let param = {
            id: this.ruleForm.id,
            brand_name: this.ruleForm.brand_name,
            brand_promotion_list: year_tbl
          };
          console.log(param);
          // 请求提交
          UpdateBrandPromotionInfo(param).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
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
        } else {
          return false;
        }
      });
    },
    // 删除按钮
    handleDeleteBtn(row) {
      this.$confirm("是否删除该条数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          UpdateBrandPromotionInfo({
            brand_promotion_list: [
              {
                id: row.id,
                action_code: -5
              }
            ]
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    // 头肩腰尾
    handletLine(row, month, budget) {
      this.dialogVisibleTline = true;
      this.messageBrand = row.brand_name;
      this.yearLevel = row.year;
      this.monthLevel = month;
      this.budgetLevel = budget;
      this.handleLevelLook(this.messageBrand, this.yearLevel, this.monthLevel);
    },
    // 阶级查询接口
    handleLevelLook(brand_name, year, month) {
      this.listLoadingTline = true;
      GetBudgetRatioListByCondition({
        brand_name,
        year,
        month
      }).then(res => {
        this.listLoadingTline = false;
        if (res.data.res_status_code == 0) {
          this.formdataTline = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 新增
    handleAddInfoBtn() {
      this.titleTline = "新增";
      this.titleTlineName = 0;
      this.innerVisibleTline = true;
      this.$nextTick(() => {
        this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
      });
    },
    // 编辑
    handleEditBtnInfo(row) {
      let rowData = Object.assign({}, row);
      this.titleTline = "编辑";
      this.titleTlineName = 1;
      this.innerVisibleTline = true;
      this.$nextTick(() => {
        this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
        this.ruleFormInfo.ratio = Math.floor(rowData.ratio * 100);
        this.ruleFormInfo.id = rowData.id;
        this.ruleFormInfo.level = rowData.level;
      });
    },
    // 新增编辑确定按钮
    handleDiaSureInfo() {
      this.$refs["ruleFormInfo"].validate(valid => {
        if (valid) {
          this.ruleFormInfo.ratio = this.ruleFormInfo.ratio / 100; // 占比
          this.ruleFormInfo.ratio_amount = Math.floor(
            this.budgetLevel * this.ruleFormInfo.ratio
          ); // 计算占比金额
          if (this.titleTlineName == 0) {
            this.ruleFormInfo.id = 0;
          }
          this.handleUpdateBudgetRatioInfo(
            {
              ...this.ruleFormInfo,
              brand_name: this.messageBrand,
              year: this.yearLevel,
              month: this.monthLevel
            },
            "操作成功！"
          );
        } else {
          return false;
        }
      });
    },
    // 删除
    handleDeleteBtnInfo(row) {
      this.$confirm("确定删除该条数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.handleUpdateBudgetRatioInfo(
            {
              action_code: -5,
              id: row.id
            },
            "删除成功！"
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    // 新增编辑删除确定
    handleUpdateBudgetRatioInfo(obj, msg) {
      UpdateBudgetRatioInfo(obj).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: msg
          });
          this.innerVisibleTline = false;
          this.handleLevelLook(
            this.messageBrand,
            this.yearLevel,
            this.monthLevel
          );
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
.ruleForm .el-rate {
  line-height: 2;
}
.basicInfo {
  padding-bottom: 10px;
  border-bottom: 1px solid #dcdfe6;
}
.w700 {
  font-weight: 700;
}
.addYear {
  border-bottom: 1px solid #dcdfe6;
}
.budgetInfo {
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
}
.mt-8 {
  margin-top: 8px;
}
.tline {
  text-decoration: underline;
  cursor: pointer;
}
</style>