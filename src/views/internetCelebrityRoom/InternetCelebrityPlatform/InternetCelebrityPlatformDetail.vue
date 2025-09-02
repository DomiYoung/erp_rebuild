<!-- 平台详情 -->
<template>
  <div class="app-container">
    <el-card shadow="never">
      <span>{{nick_name}}</span>
      <el-button class="filter-item" icon="el-icon-edit-outline" type="primary" @click="handleEdit">编辑</el-button>
      <el-button class="filter-item" icon="el-icon-delete" type="primary" @click="handleDelete">删除</el-button>
    </el-card>
    <el-tabs v-trim v-model="activeName" type="card" style="margin-top: 10px;">
      <el-tab-pane label="基本信息" name="info">
        <InternetCelebrityPlatformInfo ref="InternetCelebrityPlatformInfo" :platform_id="platform_id"/>
      </el-tab-pane>
      <!-- <el-tab-pane label="推广记录" name="record">
        <InternetCelebrityPlatformPromotion v-if="platform_id" ref="InternetCelebrityPlatformPromotion" :platform_id="platform_id" :type="'platform'"/>
      </el-tab-pane> -->
      <el-tab-pane label="操作日志" name="log">
        <Log title='操作日志' v-if="platform_id" :inDialog="false" type="celebrity_platform_tbl" :id="platform_id" />
      </el-tab-pane>
    </el-tabs>
    <InternetCelebrityPlatformCreate ref="InternetCelebrityPlatformCreate" :actionType="actionType" @getList="getDetail" :platform_id="platform_id"/>
  </div>
</template>

<script>
import { DeleteCelebrityPlatformInfo } from '@/api/internetCelebrityRoom/internetCelebrityPlatform';
import InternetCelebrityPlatformInfo from './components/InternetCelebrityPlatformInfo';
import InternetCelebrityPlatformPromotion from './components/InternetCelebrityPlatformPromotion';
import InternetCelebrityPlatformCreate from './components/InternetCelebrityPlatformCreate';
import Log from "@/components/Log";

export default {
  name: 'InternetCelebrityPlatformDetail',
  components: { InternetCelebrityPlatformInfo, InternetCelebrityPlatformCreate, InternetCelebrityPlatformPromotion, Log },
  data () {
    return {
      platform_id: '',
      nick_name: '',
      actionType: 'edit',
      activeName: 'info'
    }
  },
  mounted() {
    this.platform_id = this.$route.query.id.toString();
    this.nick_name = this.$route.query.nick_name;
    this.$nextTick(()=> {
      this.getDetail();
    })
  },
  methods: {
    handleEdit() {
      this.$refs['InternetCelebrityPlatformCreate'].handleOpen();
    },
    handleDelete() {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityPlatformInfo({id: this.platform_id}).then(res => {
          if(res.data.res_status_code == 0) {
            this.$router.replace({
              path: '/media/internetCelebrityPlatform',
              t: +new Date()
            })
            this.$message({
              type: 'success',
              message: '删除成功!'
            });
          }else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch((e) => {
        console.log(e)      
      });
    },
    // 重新查询详情
    getDetail() {
      this.$refs['InternetCelebrityPlatformInfo'].getDetail();
      // this.$refs['InternetCelebrityPlatformPromotion'].getList();
    }
  }
}
</script>

<style lang="scss" scoped>
.el-card__body {
  padding: 10px;
}
</style>
