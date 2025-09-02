<template>
  <div>
    <div v-if="isupcheck" class="app-container">
      <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="员工考勤" name="attendance"></el-tab-pane>
        <el-tab-pane label="考勤汇总" name="wokerAttendance"></el-tab-pane>
        <el-tab-pane label="工作日历" name="calendar"></el-tab-pane>
        
      </el-tabs>
      <Attendace ref="attendance" v-show="activeName==='attendance'" :secretKey="secret_key" :height='height-50'></Attendace>
      <WokerAttendance v-show="activeName==='wokerAttendance'" :secretKey="secret_key" :height='height-50'></WokerAttendance>
      <Calendar v-show="activeName==='calendar'"></Calendar>
    </div>
    <VerifyPassword ref="VerifyPassword" v-trim v-model="isupcheck" @password="handlePassword"></VerifyPassword>
  </div>
</template>
<script>
import Attendace from './components/Attendance';
import Calendar from './components/Calendar';
import WokerAttendance from './components/WokerAttendance'
import VerifyPassword from "./components/VerifyPassword";
import md5 from "@/utils/md5"; // md5进行加密
export default {
  name: 'staffAttendance',
  data () {
    return {
      activeName: 'attendance',
      isupcheck:false,
      secret_key:''
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    Attendace,
    Calendar,
    WokerAttendance,
    VerifyPassword
  },
  watch: {
      isupcheck(val) {
          if(val) {
              this.isupcheck = val; 
          }
      }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
  },
  methods: {
    md5, // md5加密
    // 获取密码
    handlePassword(password){
        this.secret_key = this.md5(password);
    },
    handleClick(tab, event) {
      // if(tab.name === "attendance") {
      //   if(!this.$refs["attendance"].isupcheck) {
      //     this.$refs["attendance"].$children[0].dialogVerifyVisible = true
      //   }
      // }
    }
  }
}
</script>

