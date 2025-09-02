<template>
  <div>

    <el-row style="padding:20px">
      <el-col :span="24">
        <el-tabs v-trim v-model="activeName" type="card">
          <el-tab-pane label="账户信息明细" name="first">
            <AccountInfoDetail v-if="activeName=='first'" :height="height" />
          </el-tab-pane>
          <el-tab-pane label="账户公司信息" name="second">
            <AccountCompanyDetail v-if="activeName=='second'" :height="height" />
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import AccountInfoDetail from './components/AccountInfoDetail'
import AccountCompanyDetail from './components/AccountCompanyDetail'
import { GetAccountDetail, SaveAccount } from '@/api/account'
import {
  GetBaseDataByCodetype,
  GetShopList,
  GetUserList,
  GetWarehouseList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'AccountDetail',
  directives: { waves },
  components: { AccountCompanyDetail, AccountInfoDetail },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'first'
    }
  },

  created() {

  },
  methods: {
  }
}

function arrMove(arr, key) {
  var temp = []
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] != key) {
      temp.push(arr[i])
    }
  }
  return temp
}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>
