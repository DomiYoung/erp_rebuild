<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='姓氏' v-trim v-model='listQuery.surname' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <div class="filter-item fz-s color444">共{{total}}条数据</div>
    </div>
    <div v-loading="listLoading" :style="{height:height+60+'px',overflow:'auto'}">
      <div v-if="list.length>0">
        <el-col class="bd surnitem" :span="1" v-for="(item,index) in list" :key="index">
          <div class="fz-m tc flex_center_center pd10_0">{{item.surname}}</div>
        </el-col>
      </div>
      <div v-else class="fz-m tc">暂无数据</div>
    </div>
    <el-dialog title="新增" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="姓氏" prop="surname">
          <el-input type="text" placeholder="姓氏" v-trim v-model="formdata.surname"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetSurnameFullList, AddSurname } from "@/api/customer";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "SurnamesList",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
      }, //搜索条件
      list: [],
      dialogFormVisible: false,
      formdata: {
        surname: ""
      }
    };
  },
  computed: {
    rules: function() {
      const rules = {
        surname: [
          {
            required: true,
            message: "请填写姓氏",
            trigger: "blur"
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
    // 获取列表
    getList() {
      this.listLoading = true;
      GetSurnameFullList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
          this.total = response.data.res_content.length;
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
    handleAdd() {
      this.dialogFormVisible = true;
    },
    submitApply(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          AddSurname(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    }
  }
};
//{"search":[],"add":{"show":false,"link":""},"table":[{"label":"税费种类","content":"name","prop":"code_type","type":"text"},{"prop":"value","content":"value","type":"text","label":"税率"},{"prop":"memo","content":"memo","type":"text","label":"备注"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time","type":"time","content":"update_time"}],"name":"taxRate","file":"tax","pagesize":"20","port":"QueryTaxRateConfig"}
</script>
<style scoped>
.surnitem:nth-child(2n + 1) {
  background-color: #f5f5f5;
}
</style>

