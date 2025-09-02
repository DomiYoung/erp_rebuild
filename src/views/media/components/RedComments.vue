<template>
    <div>
        <div class="filter-container">
            <el-input placeholder='红人昵称' v-trim v-model='listQuery.celebrity_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />  
            <el-select v-trim v-model='listQuery.brand' clearable filterable placeholder='选择品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.work_type' clearable filterable placeholder='推广方式' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in workTypeList" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.plateform' clearable filterable multiple placeholder='平台' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in plateFormList" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
            </el-select>
            <el-date-picker value-format="yyyy-MM-dd" clearable v-trim v-model="listQuery.time1" style="width: 330px;vertical-align: middle;margin-bottom: 10px;" type="daterange" @keyup.enter.native="handleFilter" range-separator="—" start-placeholder="发布日期" end-placeholder="发布日期">
            </el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>

            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='时期' fixed="left" width="70" sortable="custom" prop='year,month' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.year}}-{{ scope.row.month}}</span>
                </template>
            </el-table-column>
            <el-table-column label='发布日期' fixed="left" width="110" sortable="custom" :formatter="parseTime" prop='work_time' align="center">
            </el-table-column>
            <el-table-column label='红人' fixed="left" width="150" sortable="custom" prop='nick_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.nick_name}}</span>
                    <span v-if="scope.row.company_short_name">
                        <el-tag v-if="scope.row.company_id" type="success" size="mini">{{scope.row.company_short_name}}</el-tag>
                        <el-tag v-else type="primary" size="mini">{{scope.row.company_short_name}}</el-tag>
                    </span>
                </template>
            </el-table-column>
            <el-table-column label='微博可投粉丝数' sortable="custom" width="120" prop='real_fans_num' align="center">
                <template slot-scope="scope">
                    <span style="cursor:pointer" v-if="scope.row.real_fans_num != 0" @click="handleBtnVoteFans(scope.row)">
                        <span v-if="scope.row.real_fans_num<10000">{{ scope.row.real_fans_num}}</span>
                        <span v-else>{{scope.row.real_fans_num/10000}}万</span>
                        <i class="el-icon-s-data"></i>
                    </span>
                    <span v-else>N/A</span>
                </template>
            </el-table-column>
            <el-table-column label='品牌' width="100" sortable="custom" prop='brand' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品编码' width="100" sortable="custom" prop='goods_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称' width="250" sortable="custom" prop='goods_name' align="left" :show-overflow-tooltip="false">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='平台' width="70" sortable="custom" prop='plateform' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.plateform}}</span>
                </template>
            </el-table-column>
            <el-table-column label='推广方式' width="90" sortable="custom" prop='work_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.work_type}}</span>
                </template>
            </el-table-column>
            <el-table-column label='推广价格' width="90" sortable="custom" prop='price' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.price }}</span>
                </template>
            </el-table-column>
            <el-table-column label='3小时UV' width="100" sortable="custom" prop='uv_3h' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.uv_3h }}</span>
                </template>
            </el-table-column>
            <el-table-column label='1天UV' width="100" sortable="custom" prop='uv_1d' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.uv_1d }}</span>
                </template>
            </el-table-column>
            <el-table-column label='3天UV' width="100" sortable="custom" prop='uv_3d' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.uv_3d}}</span>
                </template>
            </el-table-column>
            <el-table-column label='ROI' width="100" sortable="custom" prop='roi' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.roi}}</span>
                </template>
            </el-table-column>
            <el-table-column label='媒介专员评分' width="150" sortable="custom" prop='zy_lv' align="center">
                <template slot-scope="scope">
                    <el-rate disabled v-trim v-model="scope.row.zy_lv"></el-rate>
                </template>
            </el-table-column>
            <el-table-column label='媒介专员评论' width="220" sortable="custom" prop='comment_zy' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_zy}}</span>
                    <span v-if="scope.row.zy_name">(by {{scope.row.zy_name}})</span>
                </template>
            </el-table-column>
            <el-table-column label='媒介专员附件' width="120" sortable="custom" prop='zy_shot' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.zy_shot" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.zy_shot)">查看截图</span>
                </template>
            </el-table-column>
            <el-table-column label='店长/品牌经理打分' width="150" sortable="custom" prop='shoper_lv' align="center">
                <template slot-scope="scope">
                    <el-rate disabled v-trim v-model="scope.row.shoper_lv"></el-rate>
                </template>
            </el-table-column>
            <el-table-column label='店长/品牌经理评论' width="220" sortable="custom" prop='comment_shoper' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_shoper}}</span>
                    <span v-if="scope.row.shoper_name">(by {{scope.row.shoper_name}})</span>
                </template>
            </el-table-column>
            <el-table-column label='数据专员打分' width="150" sortable="custom" prop='data_lv' align="center">
                <template slot-scope="scope">
                    <el-rate disabled v-trim v-model="scope.row.data_lv"></el-rate>
                </template>
            </el-table-column>
            <el-table-column label='数据专员评论' width="220" sortable="custom" prop='comment_data' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_data}}</span>
                    <span v-if="scope.row.data_name">(by {{scope.row.data_name}})</span>
                </template>
            </el-table-column>
            <el-table-column label='主管评分' width="150" sortable="custom" prop='master_lv' align="center">
                <template slot-scope="scope">
                    <el-rate disabled v-trim v-model="scope.row.master_lv"></el-rate>
                </template>
            </el-table-column>
            <el-table-column label='主管评论' width="220" sortable="custom" prop='comment_master' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_master}}</span>
                    <span v-if="scope.row.master_name">(by {{scope.row.master_name}})</span>
                </template>
            </el-table-column>
            <el-table-column label='审核状态' width="90" sortable="custom" prop='deleted' align="center">
                <template slot-scope="scope">
                    <el-tag type='success ' v-if="scope.row.deleted=='3'">审核完成</el-tag>
                    <el-tag type='primary' v-if="scope.row.deleted=='4'">推广完成</el-tag>
                    <!-- <el-tag type='warning ' v-if="scope.row.deleted=='-1'">未通过</el-tag> -->
                </template>
            </el-table-column>
            <!-- 同日志一样 -->
            <el-table-column label='审核记录' width="150" sortable="custom" align="center">
                <template slot-scope="scope">
                    <span style="cursor: pointer; " @click="handleShowAudit(scope.row.apply_id,scope.row.celebrity_id)">
                        <span style="color:#42b983;text-decoration:underline">查看</span>
                        <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
                    </span>
                </template>
            </el-table-column>
            <el-table-column label='pick理由' width="350" sortable="custom" prop='pick_view' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.pick_view}}</span>
                </template>
            </el-table-column>
            <el-table-column label='申请人' width="80" sortable="custom" prop='user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.user_name}}</span>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-chat-square" @click.native="handleComment(activeTableRow)">
                    <span>评论</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog title="评论" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
            <el-form ref="send" :model="formdata" label-position="right" label-width="130px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="媒介专员打分" prop="zy_lv">
                            <el-rate :disabled="checkPermissionByMeta('brandpromotion_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.zy_lv"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="媒介专员评论" prop="comment_zy">
                            <el-input type="textarea" placeholder="媒介专员评论" :disabled="checkPermissionByMeta('brandpromotion_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.comment_zy">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24" v-if="checkPermissionByMeta('brandpromotion_comment',this.$route.meta.page_functions)=='9'?true:false">
                        <el-form-item label="媒介专员上传截图" prop="urls">
                            <UploadFile :files="formdata.zy_shot" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf,.doc'" :maxFiles="9999" :disabled='true' @changeFile="changeFile"></UploadFile>
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="店长/品牌经理打分" prop="shoper_lv">
                            <el-rate :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.shoper_lv"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="店长/品牌经理评论" prop="comment_shoper">
                            <el-input type="textarea" placeholder="店长评论" :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.comment_shoper">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="ROI" prop="roi">
                            <el-input type="text" placeholder="ROI" :disabled="checkPermissionByMeta('BrandManager_operator_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.roi">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="3天UV" prop="uv_3d">
                            <el-input type="text" placeholder="3天UV" :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.uv_3d">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="3小时UV" prop="uv_3h">
                            <el-input type="text" placeholder="3小时UV" :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.uv_3h">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="1天UV" prop="uv_1d">
                            <el-input type="text" placeholder="1天UV" :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.uv_1d">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="数据专员评分" prop="data_lv">
                            <el-rate :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.data_lv"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="数据专员评论" prop="comment_data">
                            <el-input type="textarea" placeholder="数据专员评论" :disabled="checkPermissionByMeta('data_steward_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.comment_data">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="主管评分" prop="master_lv">
                            <el-rate :disabled="checkPermissionByMeta('promotion_master_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.master_lv"></el-rate>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="主管评论" prop="comment_master">
                            <el-input type="textarea" placeholder="主管评论" :disabled="checkPermissionByMeta('promotion_master_comment',this.$route.meta.page_functions)=='9'?false:true" v-trim v-model="formdata.comment_master">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible=false">取消</el-button>
                <el-button type="primary " @click="submitApply() ">确定</el-button>
            </div>
        </el-dialog>
        <!-- 操作日志 -->
        <el-dialog title="操作记录" :visible.sync="dialogVisibleAudit" width="950px" :append-to-body="true">
            <el-table v-loading="listLoadingAudit" stripe :key="tableKey" :data="listAudit" border fit highlight-current-row style="width: 100%;" height="400">
                <el-table-column label="序号" type="index" prop="id" align="center">
                </el-table-column>
                <el-table-column label="红人名称" width="120" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.nick_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.option_log}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作时间" width="150" align="center" prop="create_time">
                    <template slot-scope="scope">
                        <span>{{ scope.row.create_time | capitalVal }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作员" width="100" align="center" prop="create_user_name">
                    <template slot-scope="scope">
                        <span>{{ scope.row.create_user_name}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </el-dialog>
        <!-- 可投粉丝数的折线图 -->
        <el-dialog title="微博可投粉丝" :visible.sync="dialogTableVisibleVoteFans" :append-to-body="true" width="55%">
            <!-- 选择日期 -->
            <div style="margin-bottom:20px;">
                <el-date-picker type="date" placeholder='开始日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
                <el-date-picker type="date" placeholder='结束日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            </div>
            <FansVoteEcharts id="echartsVotess" height="400px" :name="nickFans+'的粉丝'" :chartdata="chartdata"></FansVoteEcharts>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogTableVisibleVoteFans = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 查看文件 -->
        <el-dialog title="查看" :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="file_path" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="9999" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import {
  GetUseableBrand,
  GetWorkListById,
  UpdatePromotionEffec,
  GetUseableKOL,
  // GetAuditHistoryList,
  GetOperationHistoryList, // 审核日志
  ExportWorkList,
  GetFollowersCountByCondition // 微博可投粉丝数
} from "@/api/media";
import { MultipleShortToLongUrl, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import Contextmenu from "@/components/Contextmenu";
import FansVoteEcharts from "./FansVoteEcharts";
export default {
  name: "redComments",
  components: { Pagination, UploadFile, Contextmenu, FansVoteEcharts },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      dialogVisibleAudit: false,
      listLoadingAudit: false,
      listAudit: [],
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        time1: [
          parseTime(
            new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
            "{y}-{m}-{d}"
          ),
          parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")
        ]
      }, //搜索条件
      list: [],
      brandList: [],
      workTypeList: [], // 推广方式
      plateFormList: [], //推广平台
      dialogFormVisible: false,
      formdata: {
        zy_shot: ""
      },
      dialogTableVisibleVoteFans: false, // 可投粉丝数
      listQueryVoteFans: {
        start_date: "",
        end_date: ""
      },
      nickFans: "",
      chartdata: [],
      celebrity_id: null,
      dialogFormVisibleLookPic: false, // 查看文件弹窗
      file_path: "" // 文件
    };
  },
  filters: {
    capitalVal(value) {
      if (!value) return "";
      return value.replace(/T/g, " ");
    },
    capitalizeRed(val) {
      if (val < 10000) {
        return val;
      } else {
        return val / 10000 + "万";
      }
    }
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
    // 查看日志
    handleShowAudit(apply_id, celebrity_id) {
      this.dialogVisibleAudit = true;
      this.listLoadingAudit = true;
      GetOperationHistoryList({
        apply_id: apply_id,
        celebrity_id: celebrity_id,
        order_by: "create_time",
        direction: "desc"
      }).then(res => {
        this.listLoadingAudit = false;
        if (res.data.res_status_code == 0) {
          this.listAudit = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 上传文件
    changeFile(i) {
      this.formdata.zy_shot = i;
    },
    //查看截图
    handleLookPic(url) {
      // 如果是短链就转，不是就不转
      if (url.indexOf("http://ziggie.cn") > -1) {
        MultipleShortToLongUrl({
          shorturl: url
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.dialogFormVisibleLookPic = true;
            this.file_path = res.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.dialogFormVisibleLookPic = true;
        this.file_path = url;
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_time = this.listQuery.time1[0];
        listQuery.end_time = this.listQuery.time1[1];
      } else {
        listQuery.start_time = "";
        listQuery.end_time = "";
      }
      if (listQuery.plateform) {
        listQuery.plateform = listQuery.plateform.join(",");
      }
      GetWorkListById(listQuery).then(response => {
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
      GetUseableBrand().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    
      // 推广方式
      GetBaseDataByCodetype({ codetype: "cele_work_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workTypeList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.plateFormList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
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
      if (column.property == "work_time")
        return parseTime(row.work_time, "{y}-{m}-{d}");
    },
    handleComment(row) {
      this.formdata = Object.assign({}, row);
      this.dialogFormVisible = true;
    },
    submitApply() {
      UpdatePromotionEffec(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 日期的处理
    handleDayLastDay(date) {
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      month = month < 10 ? "0" + month : month;
      let day = date.getDate();
      day = day < 10 ? "0" + day : day;
      return year + "-" + month + "-" + day;
    },
    handleBtnVoteFans(row) {
      this.nickFans = row.nick_name;
      this.celebrity_id = row.celebrity_id;
      this.dialogTableVisibleVoteFans = true;
      let localdate = new Date();
      let end_time = this.handleDayLastDay(localdate);
      let start_time = this.handleDayLastDay(
        new Date(localdate - 30 * 24 * 60 * 60 * 1000)
      );
      this.$set(this.listQueryVoteFans, "start_date", start_time);
      this.$set(this.listQueryVoteFans, "end_date", end_time);
      this.handleCommonVoteFans();
    },
    // 可投粉丝数调用
    handleCommonVoteFans() {
      GetFollowersCountByCondition({
        celebrity_id: this.celebrity_id,
        ...this.listQueryVoteFans
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content.realfanscount;
          this.chartdata = data ? data : [];
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //!主页面导出按钮
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.start_time = this.listQuery.time1[0];
        listQuery.end_time = this.listQuery.time1[1];
      } else {
        listQuery.start_time = "";
        listQuery.end_time = "";
      }
      if (listQuery.plateform) {
        listQuery.plateform = listQuery.plateform.join(",");
      }
      ExportWorkList(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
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
    checkPermissionByMeta
  }
};
//{"search":[{"type":"input","placeholder":"选择红人","model":"celebrity_id","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"选择品牌","model":"brand","data":"brandList","func":"GetUseableBrand","label":"brand_name","value":"brand_name"},{"type":"datepicker","placeholder":"选择年","model":"year"},{"type":"datepicker","placeholder":"选择月份","model":"month"}],"add":{"show":false,"link":""},"table":[{"label":"品牌","prop":"brand","type":"text","content":"brand"},{"prop":"goods_no","content":"goods_no","type":"text","label":"商品编码"},{"prop":"plateform","content":"plateform","type":"text","label":"平台"},{"prop":"work_type","content":"work_type","type":"text","label":"推广方式"},{"prop":"price","type":"text","content":"price","label":"推广价格"},{"prop":"comment_zy","content":"comment_zy","type":"text","label":"媒介专员评论"},{"label":"店长评论","prop":"comment_shoper","content":"comment_shoper","type":"text"},{"prop":"comment_data","label":"数据专员评论","content":"comment_data","type":"text"},{"label":"主管评论","prop":"comment_master","content":"comment_master","type":"text"},{"prop":"work_time","content":"work_time","type":"time","label":"推广时间"},{"prop":"deleted","content":"deleted","type":"tag","label":"审核状态","enum":[{"type":"success ","status_code":"1","status":"通过"},{"status_code":"0","type":"primary","status":"未审核"},{"type":"warning ","status_code":"-1","status":"未通过"}]},{"prop":"delete_view","content":"delete_view","type":"text","label":"驳回理由"},{"prop":"pick_view","label":"pick理由","content":"pick_view","type":"text"},{"prop":"goods_name","content":"goods_name","type":"text","label":"商品名称"},{"prop":"nick_name","content":"nick_name","type":"text","label":"红人"},{"prop":"user_name","content":"user_name","type":"text","label":"申请人"},{"label":"年","prop":"year","type":"text","content":"year"},{"label":"月","prop":"month","content":"month","type":"text"}],"name":"redComments","file":"media","pagesize":"50","port":"GetWorkListById"}
</script>

