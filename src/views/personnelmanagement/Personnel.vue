<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='姓名' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='应聘职位' v-trim v-model='listQuery.job_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='联系方式' v-trim v-model='listQuery.mobile' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='姓名' sortable="custom" prop='name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='应聘职位' width="100" sortable="custom" prop='job_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.job_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='年龄' sortable="custom" prop='age' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.age}}</span>
                </template>
            </el-table-column>
            <el-table-column label='婚育情况' width="100" sortable="custom" prop='married' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.married}}</span>
                </template>
            </el-table-column>
            <el-table-column label='性别' sortable="custom" prop='gender' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.gender}}</span>
                </template>
            </el-table-column>
            <el-table-column label='学历' sortable="custom" prop='educational' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.educational}}</span>
                </template>
            </el-table-column>
            <el-table-column label='工作年限' width="100" sortable="custom" prop='length_of_employment' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.length_of_employment}}</span>
                </template>
            </el-table-column>
            <el-table-column label='上家任职单位' width="120" sortable="custom" prop='last_company' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.last_company}}</span>
                </template>
            </el-table-column>
            <el-table-column label='工作亮点' width="200" sortable="custom" prop='great_point' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.great_point}}</span>
                </template>
            </el-table-column>
            <el-table-column label='HRBP' width="80" sortable="custom" prop='hrbp' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hrbp}}</span>
                </template>
            </el-table-column>
            <el-table-column label='笔试成绩' width="100" sortable="custom" prop='point' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.point}}</span>
                </template>
            </el-table-column>
            <el-table-column label='综合能力分' width="100" sortable="custom" prop='total_point' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.total_point}}</span>
                </template>
            </el-table-column>
            <el-table-column label='HRBP评价' width="200" sortable="custom" prop='hrbp_remark' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hrbp_remark}}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系方式' width="100" sortable="custom" prop='mobile' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.mobile}}</span>
                </template>
            </el-table-column>
            <el-table-column label='附件地址' width="100" sortable="custom" prop='urls' align="center">
                <template slot-scope="scope">
                    <a v-if="scope.row.urls" target="view_window" :href="BASE_CDN_API+scope.row.urls">
                        <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                </template>
            </el-table-column>
            <el-table-column label='面试时间' width="130" sortable="custom" prop='interview_time' align="center" :formatter="parseTime">
            </el-table-column>
            <!-- <el-table-column label="操作" fixed="left" align="center" width="90" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">修改</el-button> 
                </template>
            </el-table-column> -->
        </el-table>
         <!-- <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button> -->
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>  
            </div>
        </Contextmenu>  
        <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true">
            <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="100px">
                <el-row>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="姓名" prop="name">
                            <el-input type="text" placeholder="姓名" v-trim v-model="formdata.name">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="应聘职位" prop="job_name">
                            <el-input type="text" placeholder="应聘职位" v-trim v-model="formdata.job_name">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="年龄" prop="age">
                            <el-input type="number" placeholder="年龄" v-trim v-model="formdata.age">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="婚育情况" prop="married">
                            <el-select v-trim v-model="formdata.married" placeholder="请选择">
                                <el-option v-for="item in married" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="性别" prop="gender">
                            <el-select v-trim v-model="formdata.gender" placeholder="请选择">
                                <el-option v-for="item in gender" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="学历" prop="educational">
                            <el-select v-trim v-model="formdata.educational" placeholder="请选择">
                                <el-option v-for="item in educational" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="工作年限" prop="length_of_employment">
                            <el-input type="text" placeholder="工作年限" v-trim v-model="formdata.length_of_employment">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="上家任职单位" prop="last_company">
                            <el-input type="text" placeholder="上家任职单位" v-trim v-model="formdata.last_company">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="工作亮点" prop="great_point">
                            <el-input type="text" placeholder="工作亮点" v-trim v-model="formdata.great_point">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="HRBP" prop="hrbp">
                            <el-input type="text" placeholder="HRBP" v-trim v-model="formdata.hrbp">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="笔试成绩" prop="point">
                            <el-input type="text" placeholder="笔试成绩" v-trim v-model="formdata.point">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="综合能力分" prop="total_point">
                            <el-input type="text" placeholder="综合能力分" v-trim v-model="formdata.total_point">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="联系方式" prop="mobile">
                            <el-input type="text" placeholder="联系方式" v-trim v-model="formdata.mobile">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="面试时间" prop="interview_time">
                            <el-date-picker type="datetime" placeholder="面试时间" clearable v-trim v-model='formdata.interview_time' value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="附件" prop="urls">
                            <UploadFile :files="formdata.urls" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.jpg,.gif,.png,.pdf,.doc'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" style="padding:0 10px 0 0 ">
                        <el-form-item label="HRBP评价" prop="hrbp_remark">
                            <el-input type="textarea" placeholder="HRBP评价" rows="4" v-trim v-model="formdata.hrbp_remark">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply()">确定</el-button>
            </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetTalents, SaveTalent } from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "personnel",
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  computed: {
    rules: function() {
      const rules = {};
      return rules;
    }
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      activeTableRow:{},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      dialogFormVisible: false,
      formdata: {
        urls: ""
      },
      type: 1,
      gender: [
        {
          label: "男",
          value: "男"
        },
        {
          label: "女",
          value: "女"
        }
      ],
      educational: [
        {
          label: "本科",
          value: "本科"
        },
        {
          label: "专科",
          value: "专科"
        },
        {
          label: "研究生",
          value: "研究生"
        },
        {
          label: "博士",
          value: "博士"
        }
      ],
      married: [
        {
          label: "未婚先育",
          value: "未婚先育"
        },
        {
          label: "未婚未育",
          value: "未婚未育"
        },
        {
          label: "已婚未育",
          value: "已婚未育"
        },
        {
          label: "已婚已育",
          value: "已婚已育"
        }
      ],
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
    // 获取列表
    getList() {
      this.listLoading = true;
      GetTalents(this.listQuery).then(response => {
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
    // 创建
    handleCreate() {
      this.dialogFormVisible = true;
      this.type = 1;
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      this.formdata = Object.assign({}, item); // copy obj
    },

    // 上传文件
    changeFile(i) {
      this.formdata.urls = i;
    },
    parseTime(row, column) {
      if (column.property == "interview_time")
        return parseTime(row.interview_time);
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          SaveTalent(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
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
//{"search":[{"type":"input","placeholder":"姓名","model":"name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"应聘职位","model":"job_name"},{"placeholder":"联系方式","model":"mobile","type":"input"}],"add":{"show":true,"link":""},"table":[{"prop":"name","content":"name","type":"text","label":"姓名"},{"prop":"job_name","content":"job_name","type":"text","label":"应聘职位 "},{"label":"年龄","prop":"age","content":"age","type":"text"},{"label":"婚育情况","prop":"married","content":"married","type":"text"},{"label":"性别","prop":"gender","content":"gender","type":"text"},{"prop":"educational","label":"学历","content":"educational","type":"text"},{"prop":"length_of_employment","content":"length_of_employment","type":"text","label":"工作年限 "},{"prop":"last_company","content":"last_company","type":"text","label":"上个公司"},{"label":"工作亮点","prop":"great_point","content":"great_point","type":"text"},{"label":"HRBP","prop":"hrbp","content":"hrbp","type":"text"},{"prop":"point","label":"笔试成绩","content":"point","type":"text"},{"label":"综合能力分","prop":"total_point","content":"total_point","type":"text"},{"label":"HRBP评价","prop":"hrbp_remark","content":"hrbp_remark","type":"text"},{"prop":"mobile","content":"mobile","type":"text","label":"联系方式"},{"prop":"urls","label":"附件地址","content":"urls","type":"text"},{"label":"面试时间","prop":"interview_time","content":"interview_time","type":"time"}],"name":"personnel","file":"talentpool","pagesize":"50","port":"GetTalents"}
</script>

