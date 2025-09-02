<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='query.service_id' clearable filterable placeholder='处理' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in configList" :key="item.id" :label="item.service_name" :value="item.id">
                </el-option>
            </el-select>
            <el-date-picker type="date" placeholder="起始时间" :clearable="false" v-trim v-model='query.from_date' value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleFilter"></el-date-picker>
            <el-date-picker type="date" placeholder="截止时间" :clearable="false" v-trim v-model='query.to_date' value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="handleFilter"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>

            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :disabled="linename1?false:true">
                <a href="#" class="fz-m" :download="linename1+'.csv'" ref="alink" @click="handleDownload()">导出</a>
            </el-button>
        </div>
        <el-tabs v-trim v-model="activeName" type="card">
            <el-tab-pane label="柱状图" name="1">
                <chart v-loading="linename1==''" id='chart1' :height="height-100+'px'" width="100%" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" />
            </el-tab-pane>
            <el-tab-pane label="表格数据" name="2">
                <el-table v-loading="listLoading" :key="0" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
                    <el-table-column v-for="(item,index) in headerlist" :label='item.name' :prop='item.name' :key="index" align="center">
                    </el-table-column>
                </el-table>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import { GetQueryConfigList, GetDataQuery } from "@/api/dataanalysis";
import Chart from "@/components/Charts/barChart";
import { parseTime } from "@/utils/index";
export default {
  name: "dataOverview",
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
      query: {
        from_date: parseTime(
          new Date(new Date().getTime() - 15 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        to_date: parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        )
      },
      configList: [],
      activeName: "1",
      list: [],
      headerlist: [],
      linelist1_x: [],
      linelist1_y: [],
      linename1: "",
      listLoading: true
    };
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    getInfo() {
      GetQueryConfigList().then(response => {
        if (response.data.res_status_code == 0) {
          this.configList = response.data.res_content;
          if (this.$route.query.service_id) {
              console.log(Number(this.$route.query.service_id))
            this.$set(this.query, "service_id", Number(this.$route.query.service_id));
          } else {
            this.$set(
              this.query,
              "service_id",
              response.data.res_content[0].id
            );
          }
          this.handleFilter();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listLoading = true;
      this.linelist1_x = [];
      this.linelist1_y = [];
      this.linename1 = "";
      GetDataQuery(this.query).then(response => {
        this.listLoading = false;
        this.configList.forEach(element => {
          if (element.id == this.query.service_id) {
            this.linename1 = element.service_name;
          }
        });
        if (response.data.res_status_code == 0) {
          let datalist = JSON.parse(response.data.res_content);
          this.list = datalist.data_list;
          this.headerlist = datalist.header;
          let keyvalue = [];
          keyvalue.push(this.headerlist[0].name);
          keyvalue.push(this.headerlist[this.headerlist.length - 1].name);
          let linelist1_x = [];
          let linelist1_y = [];
          this.list.forEach(element => {
            if (element[keyvalue[1]]) {
              linelist1_x.push(element[keyvalue[0]]);
              linelist1_y.push(element[keyvalue[1]]);
            }
          });
          this.linelist1_x = linelist1_x;
          this.linelist1_y = linelist1_y;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDownload() {
      var str = "";
      let header_name_list = [];
      let value_list = [];
      this.headerlist.forEach(element => {
        header_name_list.push(element.name);
      });
      this.list.forEach(a => {
        let value = "";
        this.headerlist.forEach(element => {
          value = value + a[element.name] + ",";
        });
        value_list.push(value);
      });
      str += header_name_list.join(",") + "\n";
      value_list.forEach(element => {
        str += element + "\n";
      });
      str = encodeURIComponent(str);
      this.$refs.alink.href = "data:text/csv;charset=utf-8," + str;
    }
  }
};
</script>

