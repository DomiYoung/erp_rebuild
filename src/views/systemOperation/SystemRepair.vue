<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        placeholder='问题编码'
        v-trim v-model='listQuery.problem_code'
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder='问题名称'
        v-trim v-model='listQuery.problem_name'
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.problem_status"
        filterable
        placeholder="状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in statusList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="handleAdd"
      >新增</el-button>
    </div>
    <el-row>
      <el-col
        :xs="12"
        :sm="10"
        :md="10"
        :lg="10"
        :xl="10"
      >
        <div class="left-card-wrapper">
          <el-card
            class="box-card"
            shadow="hover"
            v-for="item in list"
            :key="item.id"
            @click.native="handleGetIssueDetail(item)"
            :body-style="{ padding: '5px 10px' }"
            :style="{background:item.id==editformdata.id?'#EBEEF5':''}"
          >
            <div class="card-text card-item">
              <span v-if="item.problem_code">[{{ item.problem_code }}]</span>
              <span>{{ item.problem_name }}</span>
            </div>
          </el-card>
          <div
            v-show="total==0"
            style="width:100%;text-align:center;margin-top: 40%;"
          >暂无数据</div>
        </div>
        <pagination
          v-show="total>0"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList"
        />
      </el-col>
      <el-col
        :xs="12"
        :sm="14"
        :md="14"
        :lg="14"
        :xl="14"
      >
      <transition name="el-zoom-in-top">
        <div v-show="show" :style="{background:editformdata.user_name?'#EBEEF5':'',padding: '20px 20px 0 20px'}">
          <div class="right-card-wrapper">
            <div class="top-wrapper">
              <el-form
                class="ruleForm"
                :model="editformdata"
                ref="editformdata"
                :rules="editRules"
                label-position="left"
                label-width="80px"
              >
                <el-row>
                  <el-col :span="5">
                    <el-form-item label="创建人" prop="user_name" >
                      <span>{{editformdata.user_name}}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="5">
                    <el-form-item label="创建日期" prop="create_time" >
                      <span>{{parseTime(editformdata.create_time,'{y}-{m}-{d}')}}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="7">
                    <el-form-item
                      label="问题名称"
                      prop="problem_name"
                    >
                      <el-input
                        class="noborder-input"
                        placeholder="请输入问题名称"
                        v-trim v-model="editformdata.problem_name"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="7">
                    <el-form-item
                      label="状态"
                      prop="problem_status"
                    >
                      <el-select
                        v-trim v-model="editformdata.problem_status"
                        filterable
                        clearable
                        placeholder="状态"
                        class="noborder-input"
                        style="width:100%;"
                      >
                        <el-option
                          v-for="item in statusList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-form-item
                  label="问题现象"
                  prop="problem_phenomenon"
                >
                  <el-input
                    class="noborder-input"
                    type="textarea"
                    :rows="1"
                    placeholder="请输入问题现象"
                    v-trim v-model="editformdata.problem_phenomenon"
                  ></el-input>
                </el-form-item>
                <el-form-item
                  label="解决方案"
                  prop="problem_resolvent"
                >
                  <el-input
                    type="textarea"
                    :autosize="{ minRows: 10 }"
                    placeholder="请输入解决方案"
                    v-trim v-model="editformdata.problem_resolvent"
                  ></el-input>
                </el-form-item>
              </el-form>
              <div style="text-align:center;">
                <el-button
                  type="primary"
                  @click="handleSubmit"
                >确 定</el-button>
              </div>
            </div>
            <el-divider></el-divider>
            <div class="bottom-wrapper">
              <div class="comment">
                <el-row>
                  <el-col :span="20" >
                    <el-input
                      :rows="1"
                      type="textarea"
                      placeholder="请输入评论"
                      v-trim v-model="formdataPublish.comment"
                      style="width:100%;"
                    ></el-input>
                  </el-col>
                  <el-col :span="4">
                    <el-button
                      style="margin-left:20px;"
                      type="primary"
                      @click="handleSavePublish"
                    >发表评论</el-button>
                  </el-col>
                </el-row>
                <transition name="el-zoom-in-top">
                  <div v-show="show1">
                    <el-timeline style="height: calc(50vh - 230px);overflow-y:auto;margin-top:10px;padding:0;">
                      <el-timeline-item
                        placement="top"
                        v-for="item in comment"
                        :key="item.id"
                      >
                        <el-card>
                          <div class="titleDivComment">
                            <h4>{{item.user_name}}：{{item.comment}}</h4>
                            <div>
                              <el-button
                                type="primary"
                                @click="replyComment(item.id)"
                              >回复</el-button>
                            </div>
                          </div>
                          <RepairList
                            @handleEmitDetail="handleEmitDetail"
                            :id="editformdata.id"
                            :list="item.child_comment_list"
                          ></RepairList>
                        </el-card>
                      </el-timeline-item>
                    </el-timeline>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>
      </transition>
      </el-col>
    </el-row>
    <!-- <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      :height="height-50"
      header-cell-class-name="headerstyle"
    >
      <el-table-column
        label='问题编码'
        sortable="custom"
        width="100"
        prop='problem_code'
        align="center"
      >
        <template slot-scope="scope">
          <span>{{scope.row.problem_code}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='问题名称'
        sortable="custom"
        width="240"
        prop='problem_name'
        align="left"
      >
        <template slot-scope="scope">
          <span>{{scope.row.problem_name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='状态'
        sortable="custom"
        width="120"
        prop='problem_status'
        align="center"
      >
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.problem_status === 0"
            type="primary"
          >待解决</el-tag>
          <el-tag
            v-if="scope.row.problem_status === 1"
            type="success"
          >永久解决</el-tag>
          <el-tag
            v-if="scope.row.problem_status === 2"
            type="primary"
          >临时解决</el-tag>
          <el-tag
            v-if="scope.row.problem_status === 3"
            type="warning"
          >暂时无法解决</el-tag>
          <el-tag
            v-if="scope.row.problem_status === 9"
            type="info"
          >无需解决</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label='问题现象'
        sortable="custom"
        prop='problem_phenomenon'
        align="left"
      >
        <template slot-scope="scope">
          <span>{{scope.row.problem_phenomenon}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='解决方案'
        sortable="custom"
        prop='problem_resolvent'
        align="left"
      >
        <template slot-scope="scope">
          <span>{{scope.row.problem_resolvent}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='创建人'
        sortable="custom"
        width="140"
        prop='user_name'
        align="center"
      >
        <template slot-scope="scope">
          <span>{{scope.row.user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        label='创建日期'
        sortable="custom"
        width="140"
        prop='create_time'
        align="center"
      >
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.create_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
    </el-table> -->

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleComment(activeTableRow)"
        >
          <span>评论</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :title="titleName"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      width="800px"
      top="5vh"
      :append-to-body="true"
    >
      <el-form
        class="ruleForm"
        :model="formdata"
        ref="formdata"
        :rules="rules"
        label-position="right"
        label-width="130px"
      >
        <el-form-item
          label="问题名称"
          prop="problem_name"
        >
          <el-input
            placeholder="请输入问题名称"
            v-trim v-model="formdata.problem_name"
            style="width:90%;"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="状态"
          prop="problem_status"
        >
          <el-select
            v-trim v-model="formdata.problem_status"
            filterable
            clearable
            placeholder="状态"
            style="width: 90%;"
          >
            <el-option
              v-for="item in statusList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="问题现象"
          prop="problem_phenomenon"
        >
          <el-input
            type="textarea"
            :rows="3"
            placeholder="请输入问题现象"
            v-trim v-model="formdata.problem_phenomenon"
            style="width:90%;"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="解决方案"
          prop="problem_resolvent"
        >
          <el-input
            type="textarea"
            :rows="3"
            placeholder="请输入解决方案"
            v-trim v-model="formdata.problem_resolvent"
            style="width:90%;"
          ></el-input>
        </el-form-item>
      </el-form>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button
          type="primary"
          @click="handleSave"
        >确 定</el-button>
      </span>
    </el-dialog>
    <!-- 评论 -->
    <el-dialog
      title="评论列表"
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleComment"
      width="800px"
      top="5vh"
      :append-to-body="true"
    >
      <div class="comment">
        <el-row>
          <el-col
            :span="24"
            style="text-align:left;font-weight:700"
          >
            <el-col
              :span="3"
              style="text-align:right;"
            >问题：</el-col>
            <el-col :span="18">{{problem_name}}</el-col>
          </el-col>
        </el-row>
        <el-row style="margin-top:20px;">
          <el-col
            :span="24"
            style="text-align:left;font-weight:700"
          >
            <el-col
              :span="3"
              style="text-align:right;"
            >解决方案：</el-col>
            <el-col :span="18">
              {{problem_resolvent}}
            </el-col>
          </el-col>
        </el-row>
        <el-divider></el-divider>
        <div style="margin-top:10px;">
          <el-row>
            <el-col
              :offset="2"
              :span="17"
            >
              <el-input
                :rows="3"
                type="textarea"
                placeholder="请输入评论"
                v-trim v-model="formdataPublish.comment"
                style="width:100%;"
              ></el-input>
            </el-col>
            <el-col :span="4">
              <el-button
                style="margin-left:20px;margin-top:38px;"
                type="primary"
                @click="handleSavePublish"
              >发表评论</el-button>
            </el-col>
          </el-row>
          <el-timeline style="max-height:500px;overflow-y:auto;margin-top:10px;">
            <el-timeline-item
              placement="top"
              v-for="item in comment"
              :key="item.id"
            >
              <el-card>
                <div class="titleDivComment">
                  <h4>{{item.user_name}}：{{item.comment}}</h4>
                  <div>
                    <el-button
                      type="primary"
                      @click="replyComment(item.id)"
                    >回复</el-button>
                  </div>
                </div>
                <RepairList
                  @handleEmitDetail="handleEmitDetail"
                  :id="activeTableRow.id"
                  :list="item.child_comment_list"
                ></RepairList>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogVisibleComment = false">关 闭</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="回复"
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleReply"
      width="600px"
      top="5vh"
      :append-to-body="true"
    >
      <el-form
        class="ruleForm"
        :model="formdataReply"
        ref="formdataReply"
        :rules="rulesReply"
        label-position="right"
        label-width="130px"
      >
        <el-form-item
          label="回复"
          prop="comment"
        >
          <el-input
            :rows="3"
            type="textarea"
            placeholder="请输入回复内容"
            v-trim v-model="formdataReply.comment"
            style="width:90%;"
          ></el-input>
        </el-form-item>
      </el-form>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogVisibleReply = false">取 消</el-button>
        <el-button
          type="primary"
          @click="handleSaveReply"
        >确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetSystemProblemDataList, // 查询
  AddSystemProblem, // 新增
  ModifySystemProblem, // 修改
  GetDetail, // 评论
  AddSysComment, // 发表评论
  ReplyComment // 回复评论
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import RepairList from "./components/RepairList";
export default {
  name: "systemrepair",
  components: { Pagination, Contextmenu, RepairList },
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
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        problem_status: -1
      },
      listLoading: true, //加载loading
      show: false,
      show1:false,
      list: [],
      statusList: [
        {
          label: "全部（状态）",
          value: -1
        },
        {
          label: "待解决",
          value: 0
        },
        {
          label: "永久解决",
          value: 1
        },
        {
          label: "临时解决",
          value: 2
        },
        {
          label: "暂时无法解决",
          value: 3
        },
        {
          label: "无需解决",
          value: 9
        }
      ],
      dialogVisible: false,
      editformdata: {
        id: null, // id
        problem_name: "", // 问题名称
        problem_status: "", // 状态
        problem_phenomenon: "", // 问题现象
        problem_resolvent: "" // 解决方案
      },
      editRules: {
        problem_name: [
          { required: true, message: "请输入问题名称", trigger: "blur" }
        ],
        problem_status: [
          { required: true, message: "请选择状态", trigger: "change" }
        ],
        problem_phenomenon: [
          { required: true, message: "请输入问题现象", trigger: "blur" }
        ],
        problem_resolvent: [
          { required: true, message: "请输入解决方案", trigger: "blur" }
        ]
      },
      formdata: {
        id: null, // id
        problem_name: "", // 问题名称
        problem_status: "", // 状态
        problem_phenomenon: "", // 问题现象
        problem_resolvent: "" // 解决方案
      },
      rules: {
        problem_name: [
          { required: true, message: "请输入问题名称", trigger: "blur" }
        ],
        problem_status: [
          { required: true, message: "请选择状态", trigger: "change" }
        ],
        problem_phenomenon: [
          { required: true, message: "请输入问题现象", trigger: "blur" }
        ],
        problem_resolvent: [
          { required: true, message: "请输入解决方案", trigger: "blur" }
        ]
      },
      titleName: "", // 新增编辑
      titleId: null,
      dialogVisibleComment: false, // 评论
      problem_name: "", // 问题名称
      problem_resolvent: "", // 解决方案
      comment: [], // 评论列表
      dialogVisibleReply: false, // 回复
      formdataPublish: {
        comment: "" //评论
      },
      formdataReply: {
        comment: ""
      },
      rulesReply: {
        comment: [
          { required: true, message: "请输入回复内容", trigger: "blur" }
        ]
      },
      father_comment_id: null
    };
  },
  created() {
    this.getList();
  },
  mounted() {
    // this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
    //   this.$refs.menu.closeMenu();
    // });
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList() {
      this.listLoading = true;
      GetSystemProblemDataList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.comment = [];
          this.editformdata = {};
          this.$refs["editformdata"].resetFields();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 新增
    handleAdd() {
      this.dialogVisible = true;
      this.titleName = "新增";
      this.titleId = 1;
      this.$nextTick(() => {
        this.$refs["formdata"].resetFields();
      });
    },
    // 点击获取详情
    handleGetIssueDetail(item) {
      this.show = true;
      this.$nextTick(() => {
        // 获取问题详情
        this.$refs["editformdata"].resetFields();
        this.editformdata = Object.assign({}, item);
        // 获取评论详情
        this.handleGetDetail(item.id);
      });
    },
    // 编辑
    handleEdit(row) {
      this.dialogVisible = true;
      this.titleName = "编辑";
      this.titleId = 2;
      this.$nextTick(() => {
        this.$refs["formdata"].resetFields();
        this.formdata = Object.assign({}, row);
      });
    },
    // 评论详情
    handleComment(row) {
      this.dialogVisibleComment = true;
      this.$nextTick(() => {
        this.problem_name = row.problem_name;
        this.problem_resolvent = row.problem_resolvent;
        this.formdataPublish.comment = "";
        this.handleGetDetail(row.id);
      });
    },
    // 评论详情得刷新
    handleGetDetail(id) {
      GetDetail({
        id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.comment = res.data.res_content.comment;
          if(this.comment.length>0) {
            this.show1=true;
          }else {
            this.show1=false;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 发表评论确定
    handleSavePublish() {
      if (!this.formdataPublish.comment) {
        return;
      }
      AddSysComment({
        comment: this.formdataPublish.comment,
        problem_id: this.editformdata.id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "发表成功！"
          });
          this.handleGetDetail(this.editformdata.id);
          this.formdataPublish.comment = "";
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //打开回复窗口
    replyComment(id) {
      this.dialogVisibleReply = true;
      this.$nextTick(() => {
        this.$refs["formdataReply"].resetFields();
        this.father_comment_id = id;
      });
    },
    // 回复确定按钮
    handleSaveReply() {
      this.$refs["formdataReply"].validate(valid => {
        if (valid) {
          ReplyComment({
            comment: this.formdataReply.comment,
            problem_id: this.editformdata.id,
            father_comment_id: this.father_comment_id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "回复成功！"
              });
              this.dialogVisibleReply = false;
              this.handleGetDetail(this.editformdata.id);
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
    // 刷新评论
    handleEmitDetail(id) {
      this.handleGetDetail(this.editformdata.id);
    },
    // 新增编辑确定
    handleSave() {
      this.$refs["formdata"].validate(valid => {
        if (valid) {
          if (this.titleId == 1) {
            AddSystemProblem(this.formdata).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  messgae: "操作成功！"
                });
                this.getList();
                this.dialogVisible = false;
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          } else {
            ModifySystemProblem(this.formdata).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  messgae: "操作成功！"
                });
                this.getList();
                this.dialogVisible = false;
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          }
        } else {
          return false;
        }
      });
    },
    // 编辑确定
    handleSubmit() {
      this.$refs["editformdata"].validate(valid => {
        if (valid) {
          ModifySystemProblem(this.editformdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                messgae: "操作成功！"
              });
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
    }
  }
};
</script>


<style lang="scss" scoped>
.card-text {
  font-size: 14px;
}

.card-item {
  padding: 5px 0;
}

.left-card-wrapper {
  width: 100%;
  height: calc(100vh - 240px);
  overflow-y: auto;
}

.box-card {
  width: 100%;
  border-left: none;
  border-right: none;
  border-top: none;
  cursor: pointer;
}

.right-card-wrapper {
  width: 100%;
  height: calc(100vh - 240px);
  .top-wrapper {
    height: 50%;
    overflow-y: auto;
  }
  .bottom-wrapper {
    height: 50%;
    // overflow-y: auto;
  }
}

.noborder-input {
  /deep/ .el-input__inner {
    border-radius: 0;
    border: 0;
    padding-left: 0;
    padding-right: 0;
    box-shadow: none !important;
    border-bottom: 1px solid #909399;
    background: rgb(235, 238, 245);
  }
  /deep/ .el-textarea__inner {
    border-radius: 0;
    border: 0;
    padding-left: 0;
    padding-right: 0;
    box-shadow: none !important;
    border-bottom: 1px solid #909399;
    background: rgb(235, 238, 245);
  }
}

.comment >>> .el-card__body {
  padding: 0 20px;
}

.titleDivComment {
  margin: 10px;
  display: flex;
  flex-flow: row nowrap;
  justify-content: space-between;
}

.titleDivComment h4 {
  margin: 0;
}
</style>