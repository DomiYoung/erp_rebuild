<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="date" placeholder="起始时间" :clearable="false" v-trim v-model='query.from_time' value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"></el-date-picker>
      <el-date-picker type="date" placeholder="截止时间" :clearable="false" v-trim v-model='query.to_time' value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleLine"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleLine">搜索</el-button>
    </div>
    <div>
      <chart v-loading="linelist1_x.length==0" id='chart1' height="300px" width="100%" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" />
      <chart v-loading="linelist2_x.length==0" id='chart2' height="300px" width="100%" :name="linename2" :listx="linelist2_x" :listy="linelist2_y" />
      <chart v-loading="linelist3_x.length==0" id='chart3' height="300px" width="100%" :name="linename3" :listx="linelist3_x" :listy="linelist3_y" />
      <chart v-loading="linelist4_x.length==0" id='chart4' height="300px" width="100%" :name="linename4" :listx="linelist4_x" :listy="linelist4_y" />
      <chart v-loading="linelist5_x.length==0" id='chart5' height="300px" width="100%" :name="linename5" :listx="linelist5_x" :listy="linelist5_y" />
      <chart v-loading="linelist6_x.length==0" id='chart6' height="300px" width="100%" :name="linename6" :listx="linelist6_x" :listy="linelist6_y" />
      <chart v-loading="linelist7_x.length==0" id='chart7' height="300px" width="100%" :name="linename7" :listx="linelist7_x" :listy="linelist7_y" />
    </div>
  </div>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import { GetTimeLineDataList } from "@/api/statistic";
import Chart from "@/components/Charts/lineMarker";
import { parseTime } from "@/utils/index";
export default {
  name: "systemMonitoring",
  components: { Chart },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      linelist1_x: [],
      linelist1_y: [],
      linelist2_x: [],
      linelist2_y: [],
      linelist3_x: [],
      linelist3_y: [],
      linelist4_x: [],
      linelist4_y: [],
      linelist5_x: [],
      linelist5_y: [],
      linelist6_x: [],
      linelist6_y: [],
      linelist7_x: [],
      linelist7_y: [],
      linename1: "",
      linename2: "",
      linename3: "",
      linename4: "",
      linename5: "",
      linename6: "",
      linename7: "",
      query: {
        from_time: parseTime(
          new Date(new Date().getTime() - 14 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        to_time: parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")
      }
    };
  },
  created() {
    // 获取信息
    this.handleLine();
  },
  methods: {
    handleLine() {
      this.getLine();
      this.getLine2();
      this.getLine3();
      this.getLine4();
      this.getLine5();
      this.getLine6();
      this.getLine7();
    },
    getLine() {
      this.linename1 = "";
      this.linelist1_x = [];
      this.linelist1_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "51";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename1 = name;
          this.linelist1_x = list_x;
          this.linelist1_y = list_y;
          // this.linelist1_y=[{value:123,label:'label1'},{value:43,label:'label12'},{value:33,label:'label12'},{value:22,label:'label1'},{value:123,label:'label1'}]
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine2() {
      this.linename2 = "";
      this.linelist2_x = [];
      this.linelist2_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "52";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename2 = name;
          this.linelist2_x = list_x;
          this.linelist2_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine3() {
      this.linename3 = "";
      this.linelist3_x = [];
      this.linelist3_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "53";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename3 = name;
          this.linelist3_x = list_x;
          this.linelist3_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine4() {
      this.linename4 = "";
      this.linelist4_x = [];
      this.linelist4_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "54";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename4 = name;
          this.linelist4_x = list_x;
          this.linelist4_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine5() {
      this.linename = "";
      this.linelist5_x = [];
      this.linelist5_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "55";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename5 = name;
          this.linelist5_x = list_x;
          this.linelist5_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine6() {
      this.linename = "";
      this.linelist6_x = [];
      this.linelist6_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "56";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename6 = name;
          this.linelist6_x = list_x;
          this.linelist6_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getLine7() {
      this.linename = "";
      this.linelist7_x = [];
      this.linelist7_y = [];
      var linequery = Object.assign({}, this.query);
      linequery.request_id = "57";
      linequery.version = "1";
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result;
          var name = response.data.res_content.service_name;
          var list_x = response.data.res_content.search_result[0];
          data.splice(0, 1);
          var list_y = data;
          list_x.splice(0, 1);
          this.linename7 = name;
          this.linelist7_x = list_x;
          this.linelist7_y = list_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
</script>

