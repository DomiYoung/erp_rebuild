<template>
  <div>
    <el-dialog title="平台信息" :visible.sync="dialogTableVisible" :append-to-body="true" width="55%">
      <el-dialog width="30%" :title="titleInfo" :visible.sync="innerVisible" append-to-body>
        <p style="color:red;margin-left:130px;">（请务必与红人平台昵称一致）</p>
        <el-form class="ruleFormInfo" :model="ruleFormInfo" ref="ruleFormInfo" :rules="rulesInfo" label-position="right" label-width="130px">
          <el-form-item label="昵称" prop="nick">
            <el-input v-trim v-model="ruleFormInfo.nick"></el-input>
          </el-form-item>
          <el-form-item label="平台" prop="platform_code">
            <el-select @change="handleGetLv(1)" v-trim v-model="ruleFormInfo.platform_code" :disabled="disabledInfo" style="width:100%;" placeholder="请选择">
              <el-option v-for="item in options" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="ruleFormInfo.platform_code != 'wb' && ruleFormInfo.platform_code != 'bz'" label="平台ID" prop="platform_id">
            <el-input v-trim v-model="ruleFormInfo.platform_id"></el-input>
          </el-form-item>
          <el-form-item label="粉丝数" v-if="fansFlag" prop="fans_num">
            <el-input @blur="handleGetLv(2)" v-trim v-model.number="ruleFormInfo.fans_num"></el-input>
          </el-form-item>
          <!-- 可投粉丝数微博有其他平台均没有手动维护 -->
          <el-form-item v-if="fansVoteFlag" label="微博可投粉丝数" prop="real_fans_num">
            <el-input v-trim v-model.number="ruleFormInfo.real_fans_num"></el-input>
          </el-form-item>
          <el-form-item label="阶级" prop="level">
            <el-input disabled v-trim v-model="ruleFormInfo.level"></el-input>
          </el-form-item>
          <el-form-item label="主页链接" prop="link_url" :rules="ruleFormInfo.platform_code === 'bz' ? [{ required: true, message:'平台为b站时必须输入主页链接', trigger: 'blur' },]:[]">
            <el-input v-trim v-model="ruleFormInfo.link_url"></el-input>
          </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="innerVisible = false">取 消</el-button>
          <el-button type="primary" @click="handleDiaSureInfo">确 定</el-button>
        </span>
      </el-dialog>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddInfoBtn">新增</el-button>
      <!-- style="width: 100%; margin-top:10px;" -->
      <el-table v-loading="listLoading1" :key="0" ref="table" :data="formdataInfo" border fit stripe highlight-current-row style="margin-top:10px;" height="400px" header-cell-class-name="headerstyle">
        <el-table-column label="操作" align="center" width="200" class-name="small-padding">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEditBtnInfo(scope.row)">编辑</el-button>
            <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDeleteBtnInfo(scope.row)">删除</el-button>
          </template>
        </el-table-column>
        <el-table-column label='昵称' sortable="custom" min-width="110" prop='nick' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nick}}</span>
          </template>
        </el-table-column>
        <el-table-column label='平台' sortable="custom" width="90" prop='platform_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.platform_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='粉丝数' sortable="custom" width="100" prop='fans_num' align="center">
          <template slot-scope="scope">
            <span style="cursor:pointer" @click="handleBtnFans(scope.row)">
              <span v-if="scope.row.fans_num<10000">{{ scope.row.fans_num}}</span>
              <span v-else>{{scope.row.fans_num/10000}}万</span>
              <i class="el-icon-s-data"></i>
            </span>
          </template>
        </el-table-column>
        <el-table-column label='微博可投粉丝数' sortable="custom" width="120" align="center">
          <template slot-scope="scope">
            <span style="cursor:pointer" v-if="scope.row.platform_code == 'wb' && scope.row.real_fans_num != 0" @click="handleBtnVoteFans(scope.row,2)">
              <span v-if="scope.row.real_fans_num<10000">{{ scope.row.real_fans_num}}</span>
              <span v-else>{{scope.row.real_fans_num/10000}}万</span>
              <i class="el-icon-s-data"></i>
            </span>
            <span v-else-if="scope.row.platform_code == 'wb' && scope.row.real_fans_num == 0"> N/A </span>
            <span v-else>/</span>
          </template>
        </el-table-column>
        <el-table-column label='更新时间' sortable="custom" width="130" prop='update_time' align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label='阶级' sortable="custom" width="90" prop='level' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.level}}</span>
          </template>
        </el-table-column>
        <el-table-column label='主页链接' sortable="custom" width="100" prop='link_url' align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.link_url">
              <a style="text-decoration:underline; color:blue;" :href="scope.row.link_url" target="_blank">点击查看</a>
            </span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 粉丝折线图 -->
    <el-dialog :title="platformName+'粉丝'" :visible.sync="dialogTableVisibleFans" :append-to-body="true" width="55%">
      <div style="margin-bottom:20px;">
        <el-date-picker type="date" placeholder='开始日期' @change="handleBtnFansCommon" v-trim v-model='listQueryFans.start_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='结束日期' @change="handleBtnFansCommon" v-trim v-model='listQueryFans.end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      </div>
      <FansEcharts :id="'echart_'+FansVoteEchartsId" height="400px" :name="nickFans+'的粉丝'" :chartdata="chartdata"></FansEcharts>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisibleFans = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 可投粉丝数的折线图 -->
    <el-dialog title="微博可投粉丝" :visible.sync="dialogTableVisibleVoteFans" :append-to-body="true" width="55%">
      <!-- 选择日期 -->
      <div style="margin-bottom:20px;">
        <el-date-picker type="date" placeholder='开始日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='结束日期' @change="handleCommonVoteFans" v-trim v-model='listQueryVoteFans.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      </div>
      <FansVoteEcharts :id="FansVoteEchartsId" height="400px" :name="nickFans+'的粉丝'" :chartdata="chartdata"></FansVoteEcharts>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisibleVoteFans = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import {
  GetLevelByPlatFans,
  GetPlateformInfoById,
  GetPlateFollows,
  GetFollowersCountByCondition,
  InterUpdatePlatformInfo
} from "@/api/media";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import FansEcharts from "./FansEcharts";
import FansVoteEcharts from "./FansVoteEcharts";
import { parseTime, amountFormat } from "@/utils/index";
export default {
  name: "InformationPlatform",
  components: { Pagination, Contextmenu, FansEcharts, FansVoteEcharts },
  directives: { waves },
  props: {
    celebrityId: {
      type: Number
    },
    FansVoteEchartsId: {
      type: String
    },
    Name:{
      type:String,
      default:""
    }
  },
  created() {
    this.celebrity_id = this.celebrityId;
    this.getList();
    this.getInfo();
  },
  mounted() {
    // this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
    //   this.$refs.menu.closeMenu();
    // });
  },
  data() {
    return {
      celebrity_id: 0,
      listLoading1: true,
      dialogTableVisible: false,
      dialogTableVisibleFans: false,
      dialogTableVisibleVoteFans: false,
      innerVisible: false,
      options: [],
      ruleFormInfo: {
        celebrity_id: null, // id
        nick: "", // 昵称
        platform_code: "", // 平台
        platform_id: "", // 平台ID
        fans_num: "", // 粉丝数
        real_fans_num: "", // 可投粉丝数
        link_url: "", // 主页链接
        level: "" // 阶级
      },

      formdataInfo: [], // 红人平台信息列表
      nickFans: "", // 红人名称
      platformName: "", // 平台名称
      listQueryFans: {
        start_time: "",
        end_time: "",
        nick: "",
        platform_code: ""
      },
      chartdata: [],
      // 选择日期可投粉丝数粉丝变化
      listQueryVoteFans: {
        start_date: "",
        end_date: ""
      },

      disabledInfo: false, // 平台的禁用启用
      titleInfo: "", // 平台信息新增和编辑
      titleInfoName: null, // 区分平台信息的新增和编辑
      rulesInfo: {
        nick: [{ required: true, message: "请填写昵称", trigger: "blur" }],
        platform_code: [
          { required: true, message: "请选择平台", trigger: "change" }
        ],
        platform_id: [
          { required: true, message: "请填写平台Id", trigger: "blur" }
        ]
      },

      isBzFlag: false, // b站ID
      fansFlag: false, // 粉丝数
      fansVoteFlag: false // 可投粉丝数的显示或隐藏只要微博没有编辑时隐藏
    };
  },
  methods: {
    parseTime,
    amountFormat,
    getInfo() {
      GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.options = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    getList() {},
    // 平台信息获取阶级的方法
    handleGetLv(val) {
      this.$refs["ruleFormInfo"].clearValidate(); // 打开之前清空一次
      let platform_code = this.ruleFormInfo.platform_code;
      let fans_num = this.ruleFormInfo.fans_num;
      // 平台id
      // if (platform_code == "bz") {
      //   this.isBzFlag = true;
      // } else {
      //   this.isBzFlag = false;
      // }
      // 选择平台为微博则不显示可投粉丝数
      if (val == 1) {
        if (platform_code == "wb") {
          this.fansVoteFlag = true;
          this.ruleFormInfo.real_fans_num = "";
        } else {
          this.fansVoteFlag = false;
        }
      }
      GetLevelByPlatFans({
        platform_code,
        fans_num
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ruleFormInfo.level = res.data.res_content;
        } else {
          this.ruleFormInfo.level = "";
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 红人平台的请求
    handleGetPlateRequest(celebrity_id) {
      this.dialogTableVisible = true;
      this.listLoading1 = true;
      GetPlateformInfoById({
        celebrity_id
      }).then(res => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.formdataInfo = res.data.res_content.data_list;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 平台信息模态框中新增编辑确定按钮
    handleDiaSureInfo() {
      this.$refs["ruleFormInfo"].validate(valid => {
        if (valid) {
          // 如果 不是bz 则平台id为空
          // if (this.ruleFormInfo.platform_code != "bz") {
          //   this.ruleFormInfo.platform_id = "";
          // }
          if (this.ruleFormInfo.platform_code != "wb") {
            this.ruleFormInfo.real_fans_num = "";
          }
          console.log({ ...this.ruleFormInfo });
          InterUpdatePlatformInfo({ ...this.ruleFormInfo }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });
              this.innerVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
            this.handleGetPlateRequest(this.celebrityId);
          });
        } else {
          return false;
        }
      });
    },
    // 平台信息里面的新增按钮
    handleAddInfoBtn() {
      this.titleInfo = "新增";
      this.titleInfoName = 0;
      this.innerVisible = true;
      this.disabledInfo = false;
      this.$nextTick(() => {
        this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
        this.ruleFormInfo.fans_num = "";
        this.ruleFormInfo.celebrity_id = this.celebrityId;
        this.ruleFormInfo.nick=this.Name;
        this.fansVoteFlag = false;
        this.fansFlag = true;
        // this.isBzFlag = false;
      });
    },
    // 平台信息里面的删除按钮
    handleDeleteBtnInfo(row) {
      const { celebrity_id, platform_code } = row;
      this.$confirm("确定删除该条信息?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          InterUpdatePlatformInfo({
            celebrity_id,
            platform_code,
            action_code: -5
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！"
              });
              this.handleGetPlateRequest(this.celebrityId);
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
    // 点击粉丝折线图
    handleBtnFans(row) {
      this.nickFans = row.nick; // 红人
      this.platformName = row.platform_name;
      this.dialogTableVisibleFans = true;
      let localdate = new Date();
      let end_time = this.handleDayLastDay(localdate);
      let start_time = this.handleDayLastDay(
        new Date(localdate - 365 * 24 * 60 * 60 * 1000)
      );
      this.$set(this.listQueryFans, "start_time", start_time);
      this.$set(this.listQueryFans, "end_time", end_time);
      this.$set(this.listQueryFans, "nick", row.nick);
      this.$set(this.listQueryFans, "platform_code", row.platform_code);
      this.$set(this.listQueryFans, "platform_base_id", row.platform_base_id);
      this.handleBtnFansCommon();
    },
    // 粉丝数公共方法
    handleBtnFansCommon() {
      GetPlateFollows(this.listQueryFans).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.chartdata = data ? data : [];
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 点击可投粉丝数展示折线图
    handleBtnVoteFans(row, val) {
      if (val == 2) {
        this.nickFans = row.nick; // 红人
      } else {
        this.nickFans = row.nick_name;
        this.celebrity_id = row.id;
      }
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
        celebrity_id: this.celebrityId,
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
    // 平台信息里面的编辑按钮
    handleEditBtnInfo(row) {
      let rowData = Object.assign({}, row);
      this.titleInfo = "编辑";
      this.titleInfoName = 1;
      this.innerVisible = true;
      this.disabledInfo = true;
      this.$nextTick(() => {
        this.fansVoteFlag = false; // 将粉丝数和微博可投粉丝数隐藏
        this.fansFlag = false; // 粉丝数隐藏
        this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
        this.ruleFormInfo.celebrity_id = this.celebrityId;
        this.ruleFormInfo.nick = rowData.nick;
        this.ruleFormInfo.platform_code = rowData.platform_code;
        this.ruleFormInfo.fans_num = rowData.fans_num;
        this.ruleFormInfo.link_url = rowData.link_url; // 主页链接
        this.ruleFormInfo.level = rowData.level; // 阶级
        this.ruleFormInfo.platform_id = rowData.platform_id; // 平台id
        // if (rowData.platform_code == "bz") {
        //   this.isBzFlag = true;
        //   this.ruleFormInfo.platform_id = rowData.platform_id; // 平台id
        // } else {
        //   this.isBzFlag = false;
        //   this.ruleFormInfo.platform_id = "";
        // }
        this.handleGetLv(2);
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
    }
  }
};
</script>