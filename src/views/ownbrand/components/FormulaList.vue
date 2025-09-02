<template>
  <div>
    <div class="filter-container">
      <!-- <el-select v-trim v-model='listQuery.recipe_id_by_no' clearable filterable placeholder='配方号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in repice_list" :key="item.id" :label="item.id" :value="item.id">
        </el-option>
      </el-select> -->
      <el-select v-trim v-model='listQuery.recipe_id_by_name' clearable filterable placeholder='配方名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in repice_list" :key="item.id" :label="item.recipe_name" :value="item.recipe_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.goods_type' clearable filterable placeholder='商品分类' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in goods_type_list" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='配方编号' sortable="custom" prop='recipe_no' align="center" width="160">
        <template slot-scope="scope">
          <span>{{ scope.row.recipe_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='配方名' sortable="custom" prop='recipe_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.recipe_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='关联商品数' align="center" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row. relate_goods_num}}</span>
          <el-popover placement="right" width="500" height="500" trigger="click" @show="handleGetRelateGoodsByCondition(scope.row)">
            <el-table :data="relateGoodsByCondition_list">
              <el-table-column label='品牌' prop='brand_name' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.brand_name}}</span>
                </template>
              </el-table-column>
              <el-table-column label='商品编号' prop='goods_no' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no}}</span>
                </template>
              </el-table-column>
              <!-- <el-table-column label='项目编号' prop='project_no' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.project_no}}</span>
                </template>
              </el-table-column> -->
              <el-table-column label='商品名称' prop='goods_name' align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name}}</span>
                </template>
              </el-table-column>
            </el-table>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='操作工艺' align="center" width="100">
        <template slot-scope="scope">
          <el-popover placement="right" width="500" height="500" trigger="click" @show="handleGetProcessByCondition(scope.row)">
            <el-table :data="processByCondition_list.process_list" :span-method="objectSpanMethod">
              <el-table-column label='操作工艺' align="center">
                <el-table-column label='标题' prop='process_title' align="center">
                  <template slot-scope="scope">
                    <span>{{ scope.row.process_title}}</span>
                  </template>
                </el-table-column>
                <el-table-column label='内容' prop='process_content' align="center">
                  <template slot-scope="scope">
                    <span>{{ scope.row.process_content}}</span>
                  </template>
                </el-table-column>
              </el-table-column>
              <el-table-column label='流程图' align="center">
                <template slot-scope="scope">
                  <UploadFile :files="scope.row.process_image" :filenames="scope.row.process_name" id="process_image_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :isAllow="false"></UploadFile>
                </template>
              </el-table-column>
            </el-table>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
        </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='配方测试项目' align="center" width="100">
        <template slot-scope="scope">
          <el-popover placement="right" width="600" height="500" trigger="click" @show="handleGetItemByCondition(scope.row)">
            <el-table :data="itemByCondition_list.recipe_item">
              <el-table-column label="项目" prop="project" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.project}}</span>
                </template>
              </el-table-column>
              <el-table-column label="指标" prop="target" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.target}}</span>
                </template>
              </el-table-column>
              <el-table-column label="测定方法" prop="test_method" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.test_method}}</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" prop="status" align="center">
                <template slot-scope="scope">
                   <span>{{scope.row.status}}</span>
                </template>
              </el-table-column>
              <el-table-column label="备注" prop="remark" align="center">
                <template slot-scope="scope">
                   <span>{{scope.row.remark}}</span>
                </template>
              </el-table-column>
              <el-table-column label="报告" prop="report" align="center">
                <template slot-scope="scope">
                  <a v-if="scope.row.report" :href="cdnUrl+scope.row.report" target="_bank">
                   <svg-icon class-name="link" icon-class="link" />点击查看</a>
                </template>
              </el-table-column>
            </el-table>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />查看</span>
        </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='配方提交人' sortable="custom" prop='submit_user_name' align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.submit_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='配方提交时间' sortable="custom" prop='submit_time' align="center" :formatter="parseTime" width="150">
      </el-table-column>
      <el-table-column label='下载打样单' prop='goods_name' align="center" width="100">
        <template slot-scope="scope">
          <a :href="scope.row.report" target="_bank" @click="handleLink(scope.row)">
            <svg-icon class-name="link" icon-class="link" />下载打样单</a>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" v-show="activeTableRow.show_related_goods" icon="el-icon-link" @click.native="handleRelatedGoods()">
          <span>关联商品</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleShowRecipePreview(activeTableRow)">
          <span>配方预览</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'配方预览'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-table key="1" :data="editRecipeFormdata.recipe_material" border fit highlight-current-row style="width: 100%;"  >
        <el-table-column label="相" prop="item" align="center">
          <template slot-scope="scope">
            <span>{{scope.row.item}}</span>
          </template>
        </el-table-column>
        <el-table-column label="序号" prop="index" align="center">
          <template slot-scope="scope">
            <span>{{scope.row.index}}</span>
          </template>
        </el-table-column>
        <el-table-column label="关联原料编码" prop="spec_no" align="center">
          <template slot-scope="scope">
            <span>{{scope.row.spec_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label="INCI名" prop="inci_list" align="center">
          <template slot-scope="scope">
            <div v-for="(item,index) in scope.row.inci_list" :key="index">
              <span>{{item.inci_name}}</span><br>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="比例" prop="spec_ratio" align="center">
          <template slot-scope="scope">
            <span>{{scope.row.spec_ratio}}</span>
          </template>
        </el-table-column>
        <el-table-column label="属性" prop="nature" align="center">
          <template slot-scope="scope">
            <span>{{scope.row.nature}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">确定</el-button>
      </div>
    </el-dialog>
    <!-- 预览配方 -->
    <el-dialog title="配方预览" :visible.sync="dialogEditRecipeVisible" :append-to-body="true" width="80%" id="proofSheet">
      <el-form v-loading="editRecipeLoading" :model="editRecipeFormdata" :rules="editRecipeRules" id="printEditRecipe" ref="editRecipeRuleForm" label-width="200px" class="demo-ruleForm">
        <el-row>
          <el-col :span="8">
            <el-form-item label='产品类目' prop='goods_type'>
              <el-select v-trim v-model='editRecipeFormdata.goods_type' clearable placeholder='产品分类' style="width: 100%;" class="filter-item">
                <el-option v-for="item in goods_type_list" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='配方名' prop='recipe_name'>
              <el-input placeholder='配方名'  v-trim v-model='editRecipeFormdata.recipe_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='样品编号' prop='sample_no'>
              <el-input placeholder='请输入样品编号'  v-trim v-model='editRecipeFormdata.sample_no'></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="8">
            <el-form-item label='审核人' prop='auditor'>
              <el-select v-trim v-model='editRecipeFormdata.auditor' clearable placeholder='审核人' style="width: 100%;" class="filter-item">
                <el-option v-for="item in auditor_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_material" border fit highlight-current-row :summary-method="getSummaries" show-summary style="width: 100%;"  >
              <el-table-column label="相" prop="item" align="center" width="80">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.item"></el-input>
                </template>
              </el-table-column>
              <el-table-column label="序号" prop="index" align="center" width="80">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.index"></el-input>
                </template>
              </el-table-column>
              <el-table-column label="原料编号" prop="spec_no" align="left" width="100">
                <template slot-scope="scope">
                  <span>{{scope.row.spec_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label="原料名" prop="spec_name" align="center">
                <template slot-scope="scope">
                  <el-select v-trim v-model='scope.row.spec_no' placeholder='原料名' style="width: 100%;" @change="((spec_no)=>{specNameChange(spec_no, scope.$index)})">
                    <el-option v-for="item in spec_name_list"  :key="item.spec_no" :label="item.spec_name" :value="item.spec_no">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="INCI名" prop="inci_list" align="center">
                <template slot-scope="scope">
                  <div v-for="(item,index) in scope.row.inci_list" :key="index">
                    <span>{{item.inci_name}}</span><br>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="比例" prop="spec_ratio" align="center" width="150">
                <template slot-scope="scope">
                 <el-input-number v-trim v-model="scope.row.spec_ratio" :max="100" label="比例"></el-input-number>
                </template>
              </el-table-column>
              <el-table-column label="属性" prop="nature" align="center" width="150" show-overflow-tooltip>
                <template slot-scope="scope">
                  <span>{{scope.row.nature}}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_process" border fit highlight-current-row style="width: 100%;" >
              <el-table-column label="操作工艺" prop="process_title" align="center">
                <el-table-column label="标题" prop="process_title" align="left" width="200">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.process_title" placeholder="在此处输入标题"></el-input>
                  </template>
                </el-table-column>
                <el-table-column label="内容" prop="process_content" align="left">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.process_content" placeholder="在此处输入内容"></el-input>
                  </template>
                </el-table-column>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="24">
            <el-form-item label="工艺流程">
              <div>
                <UploadFile :files="editRecipeFormdata.process_image" :filenames="editRecipeFormdata.process_name" id="process_image_id" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.xlsx,.doc,.docx'" :maxFiles="9999" :disabled='true' @changeFile="changeProcessImage" @changeFileName="changeProcessImageName" :isAllow="false"></UploadFile>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding-top:20px;">
            <el-table key="1" :data="editRecipeFormdata.recipe_item" border fit highlight-current-row style="width: 100%;" >
              <el-table-column label="项目" prop="project" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.project" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="指标" prop="target" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.target" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="测定方法" prop="test_method" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.test_method" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="状态" prop="status" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.status" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="备注" prop="remark" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-model="scope.row.remark" placeholder=""></el-input>
                </template>
              </el-table-column>
              <el-table-column label="报告" prop="report" align="center">
                <template slot-scope="scope">
                  <a v-if="scope.row.report" :href="scope.row.report" target="_bank">
                   <svg-icon class-name="link" icon-class="link" />点击查看</a>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogEditRecipeVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEditRecipeExport()">下载配方</el-button>
        <el-button type="primary" v-print="'#printEditRecipe'">打印配方</el-button>
      </div>
    </el-dialog>
    <!-- 关联商品 -->
    <el-dialog title="关联商品" :visible.sync="dialogRelatedGoodsFormVisible" :append-to-body="true" width="1100" >
      <el-form :model="RelatedGoodsFormdata" :rules="RelatedGoodsRules" ref="RelatedGoodsRuleForm" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label='配方编号' prop='recipe_no'>
              <el-input v-trim v-model="RelatedGoodsFormdata.recipe_no" placeholder="请输入配方编号" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='配方名称' prop='recipe_name'>
              <el-input v-trim v-model="RelatedGoodsFormdata.recipe_name" placeholder="请输入配方名称" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-for="(item, index) in RelatedGoodsFormdata.batch_list" :key="index">
          <el-col :span="7">
            <el-form-item label='商品编号' :prop="'batch_list.' + index +'.goods_no'" :rules="RelatedGoodsRules.goods_no">
              <el-input v-trim v-model="item.goods_no " placeholder="请输入商品编号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label='批次号' :prop="'batch_list.' + index +'.batch_no'" :rules="RelatedGoodsRules.batch_no">
              <el-input v-trim v-model="item.batch_no" placeholder="请输入批次号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label='生产数量' :prop="'batch_list.' + index +'.batch_num'" :rules="RelatedGoodsRules.batch_num">
              <el-input v-trim v-model="item.batch_num " placeholder="请输入生产数量"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="3" style="padding-left:10px;">
            <el-button size="mini" type="primary" @click="handleAddRow()">+</el-button>
            <el-button v-if="RelatedGoodsFormdata.batch_list.length > 1" size="mini" type="danger" @click="handleDelRow(item, index)">-</el-button>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
          <el-button @click="dialogRelatedGoodsFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitRelatedGoodsApply('RelatedGoodsRuleForm')">保存</el-button>
        </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBaseDataByCondition } from "@/api/common";
import { GetAllRepice, GetRecipeByCondition, GetRelateGoodsByCondition, GetProcessByCondition, GetItemByCondition, RelatedGoodsForRecipe, GetRecipeByRecipeId, GetProjectNo, GetDrawDesignByCondition, GetRecipeByDesignId, GetAllBatchByRecipeId } from "@/api/ownbrand";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "FormulaList",
  components: { Pagination,Contextmenu,UploadFile },
  directives: { waves },
  props: {
  height: {
  type: Number
  }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      cdnUrl: process.env.BASE_CDN_API,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [], 
      goods_type_list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      dialogRelatedGoodsFormVisible: false,
      editRecipeLoading: false,
      dialogEditRecipeVisible: false,
      formdata: {},
      rules: {},
      RelatedGoodsFormdata: {batch_list: [{goods_no: "", batch_no: "", batch_num: ""}]},
      RelatedGoodsRules: {
        goods_no: [
          { required: true, message: "请填写商品编号", trigger: "blur" }
        ],
        batch_no: [
          { required: true, message: "请输入批次号", trigger: "blur" }
        ],
        batch_num: [
          { required: true, message: "请输入生产数量", trigger: "blur" }
        ]
      },
      editRecipeFormdata: {},
      repice_list: [],
      editRecipeRules: {},
      relateGoodsByCondition_list: [],
      processByCondition_list: [],
      itemByCondition_list: [],
      project_no_list: [],
      spanArr: [],
      pos: null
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
      GetRecipeByCondition(this.listQuery).then(response => {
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
      // 项目编号
      GetProjectNo().then(response => {
        if (response.data.res_status_code == 0) {
          this.project_no_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetAllRepice().then(response => {
        if (response.data.res_status_code == 0) {
          this.repice_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 商品分类
      GetBaseDataByCondition({code_type: "draw_design_product_type"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.goods_type_list = response.data.res_content;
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
    // 配方预览
    handleShowRecipePreview() {
      // this.type = "edit";
      this.dialogEditRecipeVisible = true;
      this.editRecipeLoading = true;
      GetRecipeByDesignId({ design_id: this.activeTableRow.design_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.editRecipeFormdata = response.data.res_content;
          if(this.editRecipeFormdata.auditor == 0) this.editRecipeFormdata.auditor = '';
          this.editRecipeFormdata.recipe_item.forEach(item =>{
            if(item.report!==null && item.report!=="") {
              item.report = this.cdnUrl + item.report;
            }
          })
          this.editRecipeLoading = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'submit_time') return parseTime(row.submit_time);
    },
    count(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return ((prev*100000) + (curr*100000))/100000;
        } else {
          return prev;
        }
      }, 0);
    },
    amountFormat,
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values['spec_ratio'] = data.map(item => Number(item['spec_ratio']));
      columns.forEach((column, index) => {
        if (index === 0) {
        sums[index] = '合计：';
              return;
        }
        switch (column.property) {
        case 'spec_ratio':
            sums[index] = this.count(values['spec_ratio']);
            sums[index] = this.amountFormat(sums[index]);
            break;    
        default:
            sums[index] = "";
            break;
        }
      })
      return sums;
    },
     // 上传工艺流程图
    changeProcessImage(i) {
      this.editRecipeFormdata.process_image = i;
    },
    changeProcessImageName(i) {
      this.editRecipeFormdata.process_name = i;
    },
    // 关联商品数详情
    handleGetRelateGoodsByCondition(row) {
      GetRelateGoodsByCondition({ recipe_id: row.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.relateGoodsByCondition_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 操作工艺详情
    handleGetProcessByCondition(row) {
      GetProcessByCondition({ recipe_id: row.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.processByCondition_list = response.data.res_content;
          this.getSpanArr(this.processByCondition_list.process_list);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 配方测试项目
    handleGetItemByCondition(row) {
      GetItemByCondition({ recipe_id: row.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.itemByCondition_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 新增关联商品
    handleRelatedGoods() {
      this.dialogRelatedGoodsFormVisible = true;
      GetAllBatchByRecipeId({recipe_id: this.activeTableRow.id}).then(response => {
        if (response.data.res_status_code == 0) {
          if(response.data.res_content.length === 0) {
            this.RelatedGoodsFormdata = Object.assign({}, {batch_list: [{goods_no: "", batch_no: "", batch_num: ""}]});
          }else {
            this.RelatedGoodsFormdata = Object.assign({}, {batch_list: response.data.res_content});
          }
          this.RelatedGoodsFormdata.recipe_no  = this.activeTableRow.recipe_no;
          this.RelatedGoodsFormdata.recipe_id  = this.activeTableRow.id;
          this.RelatedGoodsFormdata.recipe_name = this.activeTableRow.recipe_name;
          this.$refs["RelatedGoodsRuleForm"].resetFields();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    handleAddRow() {
      this.RelatedGoodsFormdata.batch_list.push({ invoice_rate: "", invoice_origin_amount: "", invoice_image_url: "" });
    },
    handleDelRow(item) {
      let index = this.RelatedGoodsFormdata.batch_list.indexOf(item);
      if (index !== -1) {
          this.RelatedGoodsFormdata.batch_list.splice(index, 1);
      }
    },
    // 关联商品确认
    submitRelatedGoodsApply() {
      this.$refs["RelatedGoodsRuleForm"].validate(valid => {
        if(valid) {
          RelatedGoodsForRecipe(this.RelatedGoodsFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogRelatedGoodsFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 下载配方
    submitEditRecipeExport() {
      GetRecipeByDesignId({design_id:this.activeTableRow.design_id, export_excel:1}).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleLink(row) {
      GetDrawDesignByCondition({id:row.design_id, export_excel:1}).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 2) {
        const _row = this.spanArr[rowIndex];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    getSpanArr(data) {
      for (var i = 0; i < data.length; i++) {
        if (i === 0) {
          this.spanArr.push(1);
          this.pos = 0
        } else {
          // 判断当前元素与上一个元素是否相同
          if (data[i].process_image === data[i - 1].process_image) {
            this.spanArr[this.pos] += 1;
            this.spanArr.push(0);
          } else {
            this.spanArr.push(1);
            this.pos = i;
          }
        }
      }
    },
  }
};
</script>

