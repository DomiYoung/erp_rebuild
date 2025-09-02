<template>
  <div>
    <div class="filter-container">
      <el-date-picker type="month" placeholder='月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <div v-loading="listLoading" :style="{height:height+60+'px',overflow:'auto'}">
      <div class="flex_start_center fw">
        <div class="bd surnitem_head" v-for="(item,index) in weeks" :key="index">
          <div class="fz-m tc flex_center_center pd0_10 bold">{{item}}</div>
        </div>
      </div>
      <div v-if="list.length>0" class="flex_start_center fw">
        <div v-for="(item,index) in list" :key="index" :class="item.plans.length>0?'bd surnitem surnitem_active':' bd surnitem'">
          <div class="flex_center_center pd10_0">
            <el-badge :value="item.plans.length" :hidden="item.plans.length>0?false:true" class="item">
              <div class="fz-m tc flex_center_center pd0_10">{{item.date}}</div>
            </el-badge>
          </div>
          <div v-for="(a,b) in item.plans" :key="b">
            <div v-if="b<5" class="flex_between_center pd0_10 fz-s plans_content cp" @click="handleDetail(a)">
              <p class="mg_0">{{a.shop_name}}</p>
              <p class="mg_0">{{a.plan_title}}</p>
            </div>
          </div>
          <div class="fz-m flex_center_center tc">
            <p v-if="item.plans.length>=5" class="fz-m tc cp" @click="handleMore(item.plans)">查看更多</p>
          </div>
        </div>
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
    <el-dialog title="活动列表" :visible.sync="dialogTableVisible" :append-to-body="true" width="40%">
      <el-table v-loading="listLoading" :key="0" ref="table" :data="detailList" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
        <el-table-column label='店铺名' sortable="custom" width="150" prop='shop_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='活动名称' sortable="custom" prop='plan_title' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.plan_title}}</span>
          </template>
        </el-table-column>
        <el-table-column label='计划日期' sortable="custom" prop='plan_date' align="center" :formatter="parseTime">
        </el-table-column>
        <el-table-column label="操作" fixed="left" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleDetail(scope.row)" icon="el-icon-edit">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetNewListingOrderForCalendar } from "@/api/cstore";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "Calendar",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    activeName: {
      type: String
    }
  },
  data() {
    return {
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        month: parseTime(new Date(new Date().getTime()), "{y}-{m}"),
        goods_no: ""
      }, //搜索条件
      list: [],
      weeks: [
        "星期一",
        "星期二",
        "星期三",
        "星期四",
        "星期五",
        "星期六",
        "星期日"
      ],
      dialogFormVisible: false,
      dialogTableVisible: false,
      formdata: {
        surname: ""
      },
      detailList: []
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
    console.log(this);
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem("Calendar"))) {
      this.listQuery = JSON.parse(sessionStorage.getItem("Calendar"));
    }
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem("Calendar", JSON.stringify(this.listQuery));
      GetNewListingOrderForCalendar(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.listLoading = false;
          if (response.data.res_content[0].week > 0) {
            var forlen = response.data.res_content[0].week - 1;
          } else {
            var forlen = 6;
          }
          var simple = {
            date: "",
            plans: []
          };
          for (let i = 0; i < forlen; i++) {
            response.data.res_content.unshift(simple);
          }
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
    },
    handleDetail(item) {
      this.$store.dispatch("delView", this.$route);
      this.dialogTableVisible = false;
      this.$router.push({
        name: "activityDetail",
        query: {
          id: item.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          activeName: this.activeName
        }
      });
    },
    handleMore(item) {
      console.log(item);
      this.dialogTableVisible = true;
      this.detailList = item;
    },

    parseTime(row, column) {
      if (column.property == "plan_date") return parseTime(row.plan_date);
    }
  }
};
//{"search":[],"add":{"show":false,"link":""},"table":[{"label":"税费种类","content":"name","prop":"code_type","type":"text"},{"prop":"value","content":"value","type":"text","label":"税率"},{"prop":"memo","content":"memo","type":"text","label":"备注"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time","type":"time","content":"update_time"}],"name":"taxRate","file":"tax","pagesize":"20","port":"QueryTaxRateConfig"}
</script>
<style scoped>
.surnitem_head {
  width: 14.28%;
  padding: 10px 0;
}
.surnitem {
  width: 14.28%;
  height: 140px;
  overflow: hidden;
}
.plans_content p:last-child {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 150px;
}
.surnitem_active {
  background-color: bisque !important;
}
</style>

