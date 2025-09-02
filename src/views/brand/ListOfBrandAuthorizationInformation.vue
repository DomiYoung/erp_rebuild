<template>
  <div class="app-container">
    <!--搜索  -->
    <div class="filter-container">
      <el-input
        placeholder="品牌"
        v-trim v-model="listQuery.brand_name"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="授权对象"
        v-trim v-model="listQuery.authorization_target"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="公司"
        v-trim v-model="listQuery.company_name"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="渠道"
        v-trim v-model="listQuery.authorization_code"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        placeholder="授权书编码"
        v-trim v-model="listQuery.authorization_file_code"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <!-- <span>起始日区间</span> -->
      <span class="filter-item date-picker-smaller">
        <el-date-picker
          v-trim v-model="time1"
          type="daterange"
          size="mini"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
          style="width: 220px;vertical-align: middle;"
          range-separator="-"
          start-placeholder="起始日"
          end-placeholder="结束日"
          @keyup.enter.native="handleFilter"
          @change="changeCreateTime"
        >
        </el-date-picker>
      </span>
      <el-select
        v-trim v-model="listQuery.type"
        clearable
        filterable
        placeholder="请选择授权信息类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in InformationType"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-select
        v-trim v-model="listQuery.approval_status"
        clearable
        filterable
        placeholder="请选择审核状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in approval_status"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        >
        </el-option>
      </el-select>
      <el-checkbox
        label='临近过期'
        v-trim v-model='listQuery.near_expire'
        :true-label='1'
        :false-label='0'
     
        @keyup.enter.native="handleFilter"
      ></el-checkbox>
      <el-checkbox
        label='当前过期'
        v-trim v-model='listQuery.already_expire'
        :true-label='1'
        :false-label='0'
      
        @keyup.enter.native="handleFilter"
      ></el-checkbox>
      <el-button
        style="margin-left:10px"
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
        @click="linkTo"
      >新增</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
      >导出csv</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-upload2"
        @click="handleExport"
      > 品牌授权数据导入</el-button>
    </div>
    <!-- 主列表 -->
    <CommonTable
    :sortable="true"
       ref="commonTable"
      :list="list"
      :total="total"
      :height="height-20"
      :fieldConf="fieldConf"
      :listLoading="listLoading"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
    </CommonTable>
    <!-- 右键 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
      </div>
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="deleteInformation(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
      </div>
      <div slot="menuList" >
        <el-dropdown-item
          v-show="activeTableRow.file_1_url"
          size="mini"
          icon="el-icon-download"
          @click.native="downloadData(activeTableRow)"
        >
          <span>下载</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 导入 -->
    <UploadTemplate
      ref="uploadTemplate"
      :exampleFileUrl="exampleFileUrl"
      :exampleFileName="exampleFileName"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import {
   GetDelete,    //删除
  GetListByCondition, //获取品牌授权信息列表
  GetExport, //将画面检索数据导出为csv格式文件
  PostImport, //导入
} from "@/api/brand";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves";
import CommonTable from "@/components/CommonTable";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
import UploadTemplate from "@/components/UploadTemplate";
export default {
  name: "ListOfBrandAuthorizationInformation",
  directives: {
    waves,
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    Pagination,
    Contextmenu,
    CommonTable,
    UploadTemplate,
  },
  data() {
    return {
      approval_status: [], //审核状态
      InformationType: [], //授权信息类型
      time: "", // 修改日期
      time1: "", // 建单日期
      exampleFileUrl:
        process.env.BASE_Download_API + "Templates/authorization_import.xlsx", // 模板导入实例文件地址
      exampleFileName: "品牌授权信息一览导入模板", // 模板导入实例文件名称
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        group_show: "1",
        authorization_kind: 2,
        order_by: "",
        direction: "",
      }, //搜索条件
      list: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      delatedata:"",
    };
  },
  created() {
    this.getList();
    this.getInfo();
  },
  methods: {
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    getList() {
      this.listLoading = true;
      GetListByCondition(this.listQuery).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    getInfo() {
      // 审核状态
      GetBaseDataByCodetype({ codetype: "product_process_status" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.approval_status = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
      //   授权信息类型
      GetBaseDataByCodetype({ codetype: "product_authorization_type" }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.InformationType = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        }
      );
    },
    // 日期
    changeCreateTime() {
      this.$set(
        this.listQuery,
        "authorization_start_date",
        (this.time1 && this.time1[0]) || ""
      );
      this.$set(
        this.listQuery,
        "due_date",
        (this.time1 && this.time1[1]) || ""
      );
    },
        // 删除弹窗
    deleteInformation(e){
          this.$confirm('此操作将永久删除该文件, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          GetDelete({id: this.delatedata.id}).then((response)=>{
            if (response.data.res_status_code == 0) {
                this.$message({
                    type: "success",
                    message: "删除成功",
                });
                 this.getList();
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message,
                });
                }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
    },
    // 下载
    downloadData(e){
        //必须同源才能下载
         window.open("http://cdn.upyun.mallimg.shjinjia.com.cn/" + e.file_1_url)
    },
    // 编辑 row为当前行数据 operationStatus:1为编辑  0为新增
    handleEdit(e) {
      this.$router.push({
        name: "brandAuthorizationInformation",
        query: {
          id: e.id,
          operationStatus: 1,
           t: +new Date(),
           parent_t: this.$route.query.t
        },
      });
    },
    // 新增  operationStatus:1为编辑  0为新增
    linkTo() {
      this.$router.push({
        name: "brandAuthorizationInformation",
        query: {
          operationStatus: 0,
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: "brandAuthorizationInformation",
        },
      });
    },
    // 导入svn
    handleExport() {
      this.$refs.uploadTemplate.handleOpen();
    },
    // 导入
    submitFile(file_path) {
      PostImport({
        filePath: file_path,
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$refs.uploadTemplate.handleClose();
          this.handleFilter();
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading();
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration: "5000",
          });
        }
      });
    },
    // 导出
    handleDownload() {
      GetExport({
        ...this.listQuery,
      }).then((response) => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true;
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 刷新列表
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
  },
};
</script>