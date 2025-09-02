<template>
  <div class="calendar">
    <div class="filter-container">
      <el-date-picker
        type="month"
        placeholder="月份"
        v-trim v-model="listQuery.month"
        value-format="yyyy-MM"
        class="filter-item"
        style="width: 200px;"
      ></el-date-picker>
      <el-button class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <div class="el-calendar__header">
      <span class="el-icon-arrow-left back" v-if="show" @click="handleBack"></span>
      <div class="el-calendar__title">
        <font>{{time}}</font>
      </div>
    </div>
    <div class="month-wrapper" v-show="!show">
      <table cellspacing="0" cellpadding="0" class="el-calendar-table" v-loading="listLoading">
        <tbody>
          <tr v-for="(list,index) in MonthList" :key="index">
            <td
              v-for="(item,index) in list"
              :key="index"
              @click="handleGetMonth(item)"
              class="month"
            >
              <div class="calendar-month">
                <span>
                  <font style="font-weight:bold">{{item.month | parseMonth}}</font>
                </span>
              </div>
              <div class="thumbnail">
                <Thumbnail :dayList="item.day_list"></Thumbnail>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="day-wrapper" v-show="show">
      <table cellspacing="0" cellpadding="0" class="el-calendar-table" v-loading="listLoading">
        <thead>
          <th v-for="(week,index) in weekList" :key="index">
            <font>{{week}}</font>
          </th>
        </thead>
        <tbody>
          <tr v-for="(list,index) in lists" :key="index">
            <td v-for="(item,index) in list" :key="index">
              <div
                class="el-calendar-day"
                @click="handleGetDay(item)"
                :class="[
                  {addcolor: item.type === '1'},
                  {minuscolor: item.type === '2'},
                  {colorbbb: (item.week === '6' || item.week === '0') && !item.type},
                  {color444: (item.week !== '6' || item.week !== '0') && !item.type}
                ]"
              >
                <span>
                  <font style="vertical-align: inherit;">{{item.date.substring(8, 10)}}</font>
                  <div v-if="item.type === '2'" class="day-status">班</div>
                  <div v-if="item.type === '1'" class="day-status">休</div>
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <el-dialog title="修改" :visible.sync="dialogFormVisible" :append-to-body="true" :width="'500px'">
      <el-form :model="form" label-width="130px">
        <el-form-item label="设为">
          <el-select v-trim v-model="form.type" placeholder="请选择活动区域" width="200px">
            <el-option label="无" value="0"></el-option>
            <el-option label="工作日" value="2"></el-option>
            <el-option label="休息日" value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注/描述">
          <el-input
            width="200px"
            type="textarea"
            v-trim v-model="form.remark"
            :autosize="{ minRows: 2, maxRows: 4}"
            placeholder="请输入内容"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Thumbnail from "./Thumbnail"; // 日历缩略图组件
import { GetHolidayInfo, EditHolidayInfo } from "@/api/personnelmanagement";
import { parseTime } from "@/utils/index";

export default {
  name: "calendar",
  data() {
    return {
      show: false,
      listLoading: false,
      dialogFormVisible: false,
      lists: [],
      MonthList: [],
      time: "",
      weekList: ["星期一","星期二","星期三","星期四","星期五","星期六","星期日"],
      listQuery: {
        month: parseTime(new Date(new Date().getTime()), "{y}-{m}")
      },
      form: {
        type: "0",
        remark: "",
        date: ""
      }
    };
  },
  methods: {
    getList() {
      GetHolidayInfo(this.listQuery).then(response => {
        this.listLoading = true;
        if (response.data.res_status_code == 0) {
          this.time = `${this.listQuery.month.split("-")[0]}年${
            this.listQuery.month.split("-")[1]
          }月`;
          this.listLoading = false;
          let arr = [];
          if (response.data.res_content[0].day_list[0].week > 0) {
            var forlen = response.data.res_content[0].day_list[0].week - 1;
          } else {
            var forlen = 6;
          }
          var simple = {
            date: ""
          };
          for (let i = 0; i < forlen; i++) {
            response.data.res_content[0].day_list.unshift(simple);
          }
          for (
            let i = 0;
            i < response.data.res_content[0].day_list.length;
            i += 7
          ) {
            arr.push(response.data.res_content[0].day_list.slice(i, i + 7));
          }
          this.lists = arr;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getMonthList() {
      let year = this.listQuery.month.split("-")[0];
      GetHolidayInfo({ year }).then(response => {
        this.listLoading = true;
        if (response.data.res_status_code == 0) {
          this.listLoading = false;
          for (let i = 0; i < response.data.res_content.length; i += 4) {
            this.MonthList.push(response.data.res_content.slice(i, i + 4));
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.show = true;
      this.getList();
    },
    handleGetMonth(obj) {
      let currentDate = new Date(obj.month);
      let currentYear = currentDate.getFullYear();
      let currentMonth = currentDate.getMonth() + 1 + "";
      currentMonth = ("00" + currentMonth).substr(currentMonth.length);
      let newDate = `${currentYear}-${currentMonth}`; // 获取所选年月 2019-08
      this.listQuery.month = newDate;
      this.show = true;
      this.getList();
    },
    handleGetDay(val) {
      if (!val.date) return;
      this.dialogFormVisible = true;
      this.form.date = val.date.substring(0, 10);
      this.form.type = val.type ? val.type : "0";
      this.form.remark = val.remark ? val.remark : "";
    },
    handleSubmit() {
      EditHolidayInfo(this.form).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible = false;
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.handleFilter();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleBack() {
      this.show = false;
      this.time = `${this.listQuery.month.split("-")[0]}年`;
    }
  },
  components: {
    Thumbnail
  },
  filters: {
    parseMonth(val) {
      let d = new Date(val);
      let month = d.getMonth();
      let arr = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
      return arr[parseInt(month)] + "月";
    }
  },
  created() {
    this.getMonthList();
    this.time = `${this.listQuery.month.split("-")[0]}年`;
  }
};
</script>

<style lang="scss" scoped>
.calendar {
  position: relative;
  .month {
    text-align: center;
    cursor: pointer;
  }
  .month:hover{
    background: #edf4f5;
  }
  .calendar-month {
    line-height: 40px;
    height: 30px;
  }
  .el-calendar-day:hover{
    background: #edf4f5;
  }
  .el-calendar__header {
    display: flex;
    .back {
      position: relative;
      left: 0;
      cursor: pointer;
      font-size: 20px;
    }
    .el-calendar__title {
      flex: 1;
      text-align: center;
    }
  }
  .thumbnail {
    width: 100%;
    padding: 10px;
  }
  .day-status {
    margin-top: 20px;
  }
}
</style>

