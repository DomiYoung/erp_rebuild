<template>
  <div class="attendance">
    <div class="attendace-wrapper">
      <div class="filter-container">
      <el-input placeholder='工号' v-trim v-model='listQuery.staff_no' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='员工姓名' v-trim v-model='listQuery.staff_name' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.datetime_month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.category' clearable filterable placeholder='类目' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='ID' v-trim v-model='listQuery.id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-cascader v-trim v-model="listQuery.last_dept" placeholder='部门' :props="defaultProps" class="filter-item" :options="options" style="width: 500px;" clearable></el-cascader>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" @click="handleCreate">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOpen" v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
      </el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-button v-waves class="filter-item" type="danger" :disabled="multipleSelection.length > 1?false:true" @click="handleBatchDel">批量删除</el-button>
      </div>
      <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height" @header-contextmenu="openHeaderMenu" @row-contextmenu="openMenu" @row-click="openMenu" @header-dragend="handleDragent" @selection-change="handleSelectionChange" header-cell-class-name="headerstyle">
        <el-table-column type="selection" width="55" align="center"></el-table-column>
        <template v-for="(item,index) in field_conf.field_list">
          <el-table-column v-if="item.field_code =='id'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed>
            <template slot-scope="scope">
              <span>{{ scope.row.id}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='staff_no'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed>
            <template slot-scope="scope">
              <span>{{ scope.row.staff_no}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='staff_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed>
            <template slot-scope="scope">
              <span>{{ scope.row.staff_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='month'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed>
            <template slot-scope="scope">
              <span>{{ scope.row.month}}</span>
            </template>
          </el-table-column>
          <el-table-column fixed="left" v-if="item.field_code =='staff_status'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <el-tag type='success' v-if="scope.row.staff_status=='1'">正式</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='2'">新进</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='3'">劳务</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='4'">试用</el-tag>
              <el-tag type='success' v-if="scope.row.staff_status=='5'">转正</el-tag>
              <el-tag type='primary' v-if="scope.row.staff_status=='6'">实习</el-tag>
              <el-tag type='info' v-if="scope.row.staff_status=='7'">离职</el-tag>        
            </template>            
          </el-table-column>                    
          <el-table-column v-if="item.field_code =='category'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.category == '1'">前台</el-tag>
              <el-tag v-if="scope.row.category == '2'">中台</el-tag>
              <el-tag v-if="scope.row.category == '3'">后台</el-tag>
              <el-tag v-if="scope.row.category == '4'">高管</el-tag>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='company_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.company_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='first_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.first_dept}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='second_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.second_dept}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='third_dept'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.third_dept }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='station'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.station }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='standard_attendance_days'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.standard_attendance_days}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='ought_attendance_days'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.ought_attendance_days}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='actual_attendance_days'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.actual_attendance_days}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='unpaid_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.unpaid_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='sick_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.sick_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='maternity_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.maternity_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='prenatal_checkup_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.prenatal_checkup_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='paternity_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.paternity_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='annual_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.annual_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='mourning_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.mourning_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='marriage_leave'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.marriage_leave}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='missing_card_count'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.missing_card_count}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='late_count'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.late_count}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='neglect_days'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.neglect_days}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='overtime_hours'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.overtime_hours}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='remark'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" show-overflow-tooltip>
            <template slot-scope="scope">
              <span>{{ scope.row.remark}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_user_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.create_user_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='create_time'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_user_name'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.update_user_name}}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.field_code =='update_time'" :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime">
          </el-table-column>
        </template>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
            v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
          >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-delete"
            @click.native="handleDelete(activeTableRow)"
            v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
          >
            <span>删除</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
          >
            <Log showType="text" type="StaffAttendance" :id="activeTableRow.id" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
      <el-dialog :title="type==1?'新增':'修改'" :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
        <el-form ref="sends" :rules="rules" :model="formdata" label-position="right" label-width="120px">
          <el-row>
            <el-col :span="6">
              <el-form-item label="工号" prop="staff_no">
                <el-input placeholder="请输入工号" :disabled="type==1?false:true" v-trim v-model="formdata.staff_no" @change="handleStatusByNo($event)">
                </el-input>
              </el-form-item>
            </el-col>
          <!-- <el-form-item label="姓名" prop="staff_name">
                      <el-input placeholder="请输入姓名" v-trim v-model="formdata.staff_name">
                      </el-input>
                  </el-form-item> -->
            <el-col :span="6">
              <el-form-item label="月份" prop="month">
                <el-date-picker type="month" placeholder='选择月份' v-trim v-model='formdata.month' style="width:100%;" value-format="yyyy-MM"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="标准出勤天数" prop="standard_attendance_days">
                <el-input placeholder="请输入标准出勤天数" type="number" v-trim v-model="formdata.standard_attendance_days">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="应出勤天数" prop="ought_attendance_days">
                <el-input placeholder="请输入应出勤天数" type="number" v-trim v-model="formdata.ought_attendance_days">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="实际出勤天数" prop="actual_attendance_days">
                <el-input placeholder="请输入实际出勤天数" type="number" v-trim v-model="formdata.actual_attendance_days">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="事假(小时)" prop="unpaid_leave">
                <el-input placeholder="请输入事假(小时)" type="number" v-trim v-model="formdata.unpaid_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="病假(小时)" prop="sick_leave">
                <el-input placeholder="请输入病假(小时)" type="number" v-trim v-model="formdata.sick_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="迟到/早退次数" prop="late_count">
                <el-input placeholder="请输入迟到/早退次数" type="number" v-trim v-model="formdata.late_count">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="旷工天数(小时)" prop="neglect_days">
                <el-input placeholder="请输入旷工天数(小时)" type="number" v-trim v-model="formdata.neglect_days">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="加班小时" prop="overtime_hours">
                <el-input placeholder="请输入加班小时" type="number" v-trim v-model="formdata.overtime_hours">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="产假(小时)" prop="maternity_leave">
                <el-input placeholder="请输入产假(小时)" type="number" v-trim v-model="formdata.maternity_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="产检假(小时)" prop="prenatal_checkup_leave">
                <el-input placeholder="请输入产检假(小时)" type="number" v-trim v-model="formdata.prenatal_checkup_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="陪产假(小时)" prop="paternity_leave">
                <el-input placeholder="请输入陪产假(小时)" type="number" v-trim v-model="formdata.paternity_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="年假(小时)" prop="annual_leave">
                <el-input placeholder="请输入年假(小时)" type="number" v-trim v-model="formdata.annual_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="丧假(小时)" prop="mourning_leave">
                <el-input placeholder="请输入丧假(小时)" type="number" v-trim v-model="formdata.mourning_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="婚假(小时)" prop="marriage_leave">
                <el-input placeholder="请输入婚假(小时)" type="number" v-trim v-model="formdata.marriage_leave">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="备注" prop="remark">
                <el-input placeholder="请输入备注" v-trim v-model="formdata.remark">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="缺卡次数" prop="missing_card_count">
                <el-input placeholder="请输入缺卡次数" type="number" v-trim v-model="formdata.missing_card_count">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" :disabled="disableSave" :icon="disableSave ? 'el-icon-loading' : ''" @click="submitApply('sends')">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog title="上传" :close-on-click-modal="false" :visible.sync="dialogUploadVisible" :append-to-body="true">
        <el-form ref="send" :rules="uploadrules" :model="formdata1" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a target="view_window" :href="exampleFile">
              <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile :files="file_url" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
          </el-form-item>
          <el-form-item label="月份"  prop="datetime_month">
            <el-date-picker type="month" placeholder='选择月份' v-trim v-model='formdata1.datetime_month' value-format="yyyy-MM"></el-date-picker>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible = false">取消</el-button>
          <el-button type="primary" :disabled="disableFlag" :icon="disableFlag ? 'el-icon-loading' : ''" @click="submitFile()">确认</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  GetStaffAttendanceByCondition,
  ImportStaffAttendanceInfo,
  DeleteStaffAttendanceById,
  AddStaffAttendance,
  EditStaffAttendance,
  RequestVerifyCode, // 获取验证码
  ResetSalarySecretKey, // 修改密码
  GetRegisterOrgTree, // 部门
  QueryStaffStatusByNo
} from "@/api/personnelmanagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Log from "./Log";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import HeaderContextmenu from "@/components/HeaderContextmenu";
import _ from "lodash"
export default {
  name: "attendance",
  components: { Pagination, UploadFile, Log, Contextmenu, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    secretKey:{
      type:String
    }
  },
  data() {
    return {
      categoryList:[],
      activeTableRow:{},
      exampleFile: process.env.BASE_Download_API+"Templates/staff_attendance.xlsx",
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        datetime_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
        ),
        last_dept:[]
      }, //搜索条件
      list: [],
      type: 1,
      dialogFormVisible: false,
      formdata: {},
      dialogUploadVisible: false,
      dialogResetPassVisible: false,
      dialogVerifyVisible: false,
      isupcheck: false,
      file_url: "",
      formdata1: {},
      passwordRules: {
        verify_code: [{ required: true, message: "请输入验证码", trigger: "blur" }],
        key: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
      passwordForm: {
        verify_code: "",
        key: ""
      },
      options:[],
      defaultProps:{
        value:'id',
        label:'name',
        children:'children',
        checkStrictly: true
      }, // 默认对应的键值
      disableFlag:false,
      disableSave:false,
      field_conf:{},
      multipleSelection:false
    };
  },
  computed: {
    rules: function() {
      const rules = {};
      return rules;
    },
    uploadrules: function() {
      const rules = {
        datetime_month: [
          {
            required: true,
            trigger: "blur",
            message: "请选择月份",
          }
        ]
      };
      return rules;
    }
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    checkPermissionByMeta,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if(listQuery.last_dept.length > 0){
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length-1];
      }else{
        listQuery.last_dept = '';
      } 
      GetStaffAttendanceByCondition({
        ...listQuery,
        secret_key:this.secretKey
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.field_conf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(()=>{
            this.$refs.table.doLayout()
          })
        }else if(response.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true,
          });
        }
      });
    },
     // 处理数据
    tranKlTree(arr){
      if(!arr || !arr.length) return;
      return arr.map(item => ({
        id:item.id,
        name:item.name,
        children:this.tranKlTree(item.children)
      }))
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: "category" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.categoryList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 获取各级部门
      GetRegisterOrgTree({ user_info_required: 0,show_header:0 }).then(response => {
        if (response.data.res_status_code == 0) {
           this.options = JSON.parse(response.data.res_content);
           this.options = this.tranKlTree(this.options);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 跳转
    handleCreate() {
      this.dialogFormVisible = true;
      this.type = 1;
      this.formdata = Object.assign({}, {}); // copy obj
      this.$set(this.formdata, "standard_attendance_days", 21.75);
      this.$set(this.formdata, "ought_attendance_days", 21.75);
      this.$set(this.formdata, "actual_attendance_days", 21.75);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      this.formdata = _.cloneDeep(item);
      let formArr = ["unpaid_leave", "sick_leave", "maternity_leave", "prenatal_checkup_leave", "paternity_leave", "annual_leave", "mourning_leave", "marriage_leave", "neglect_days"]
      formArr.map(item => {
        this.formdata[item] = this.formdata[item] * 8
      })
    },
    submitApply() {
      this.$refs["sends"].validate(valid => {
        if (valid) {
          this.disableSave = true;
          let formdata = Object.assign({},this.formdata);
          if (this.type == 1) {
            AddStaffAttendance({
              ...formdata,
              secret_key:this.secretKey
            }).then(response => {
              this.disableSave = false;
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.getList();
              }else if(response.data.res_status_code == 50023){
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                  duration:0,
                  showClose: true,
                });
                location.reload();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                  duration:0,
                  showClose: true,
                });
              }
            });
          } else {
            EditStaffAttendance({
              ...formdata,
              secret_key:this.secretKey
            }).then(response => {
              this.disableSave = false;
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.getList();
              }else if(response.data.res_status_code == 50023){
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                  duration:0,
                  showClose: true,
                });
                location.reload();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message,
                  duration:0,
                  showClose: true,
                });
              }
            });
          }
        }
      });
    },
    // 实习生状态时清空出勤天数
    handleStatusByNo(val){
      if(val){
        QueryStaffStatusByNo({ staff_no: val,secret_key:this.secretKey }).then(response => {
        if (response.data.res_status_code == 0) {
          let status = response.data.res_content
          if(status == '6'){
            this.$set(this.formdata, "standard_attendance_days", "");
            this.$set(this.formdata, "ought_attendance_days", "");
            this.$set(this.formdata, "actual_attendance_days", "");
          } else {
            this.$set(this.formdata, "standard_attendance_days", 21.75);
            this.$set(this.formdata, "ought_attendance_days", 21.75);
            this.$set(this.formdata, "actual_attendance_days", 21.75);
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      }
    },
    parseTime(row, column) {
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleOpen() {
      this.dialogUploadVisible = true;
      this.$set(this,'file_url','');
      this.$set(this.formdata1,'datetime_month','');
      this.disableFlag = false;
    },
    changeFile(i) {
      this.file_url = i;
    },
    submitFile() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          this.disableFlag = true;
          ImportStaffAttendanceInfo({
            filePath: this.file_url,
            datetime_month: this.formdata1.datetime_month,
            secret_key:this.secretKey
          }).then(response => {
            this.disableFlag = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.dialogUploadVisible = false;
              this.getList();
            }else if(response.data.res_status_code == 50023){
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration:0,
                showClose: true,
              });
              location.reload();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration:0,
                showClose: true,
              });
            }
          });
        }
      });
    },
    // 导出
    handleDownload() {
      let listQuery=Object.assign({},this.listQuery)
      if(listQuery.last_dept.length > 0){
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length-1];
      }else{
        listQuery.last_dept = '';
      } 
      listQuery.export_excel=1;     
      GetStaffAttendanceByCondition({
        ...listQuery,
        secret_key:this.secretKey
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        }else if(res.data.res_status_code == 50023){
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
          location.reload();//重新加载当前页面
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration:0,
            showClose: true,
          });
        }
        
      });
    },
    handleSelectionChange(val){
      this.multipleSelection = val;
    },
    // 批量删除
    handleBatchDel(){
      let userId = '';
      let arr = this.multipleSelection.map(item => item.id);
      userId = arr.join(',');
      this.delUser(userId)
    },
    handleDelete(row){
      this.delUser(row.id)
    },
    delUser(userId) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteStaffAttendanceById({ 
            id: userId,
            secret_key:this.secretKey
            }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
            }else if(response.data.res_status_code == 50023){
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration:0,
                showClose: true,
              });
              location.reload();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration:0,
                showClose: true,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
  },
  filters: {
    getDayTohour(val) {
      return val*8
    }
  }
};
</script>

<style lang="scss" scoped>

</style>
