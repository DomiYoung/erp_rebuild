<template>
  <el-container>
    <div class="app-container">
      <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="菜单同步" name="MenuSync">
          <MenuSync ref="MenuSync" :height="height - 70" @getList="getList"/>
        </el-tab-pane>
        <el-tab-pane label="表头同步" name="HeaderSync">
          <HeaderSync ref="HeaderSync" :height="height - 50" @getList="getList"/>
        </el-tab-pane>
        <el-tab-pane label="自定义配置同步" name="CustomConfigurationSync">
          <CustomConfigurationSync ref="CustomConfigurationSync" :height="height - 50" @getList="getList"/>
        </el-tab-pane>
        <el-tab-pane label="数据源同步" name="DataSourceSync">
          <DataSourceSync ref="DataSourceSync" :height="height - 50" @getList="getList"/>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-footer>
      <div>
        <span class="info">如待同步数据在正式库已存在，则会覆盖正式库数据</span>
        <el-button type="primary" @click="handleSync">同步</el-button>
      </div>
    </el-footer>
  </el-container>
</template>

<script>
import MenuSync from './components/MenuSync'
import HeaderSync from './components/HeaderSync'
import CustomConfigurationSync from './components/CustomConfigurationSync'
import DataSourceSync from './components/DataSourceSync'
import { SaveProduct, PostDevFromFangxing, PostDevCustomConfFromFangxing, PostDevFromFangxingToolDataSource } from '@/api/systemOperation'
export default {
  name: 'MenuAdministration',
  components: { MenuSync, HeaderSync, CustomConfigurationSync, DataSourceSync },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'MenuSync',
      formdata: [],
      apiList: {
        'MenuSync': SaveProduct,
        'HeaderSync': PostDevFromFangxing,
        'CustomConfigurationSync': PostDevCustomConfFromFangxing,
        'DataSourceSync': PostDevFromFangxingToolDataSource
      }
    }
  },
  methods: {
    handleClick(tab, event) {
      this.formdata = []
    },
    getList(val) {
      this.formdata = []
      this.formdata = [...val]
    },
    async handleSync() {
      const response = await this.apiList[this.activeName](this.formdata)
      if (+response.data.res_status_code === 0) {
        this.$message.success('同步成功')
        if (this.$refs.MenuSync && this.activeName === 'MenuSync') {
          this.$refs.MenuSync.getDevList()
          this.$refs.MenuSync.getProList()
        } else if (this.$refs[this.activeName]) {
          this.$refs[this.activeName].getList()
        }
        this.formdata = []
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
/deep/ .el-footer {
  position: fixed;
  z-index: 9999;
  bottom: 0;
  right: 0;
  background-color: #f2f2f2;
  width: 100%;
  vertical-align: middle;
  text-align: right;
  display: flex;
  justify-content: center;
  flex-direction: column;
  .info {
    color: red;
    margin-right: 10px;
  }
}

/deep/ .el-tabs__content{
  margin-bottom: 50px;
}
</style>
