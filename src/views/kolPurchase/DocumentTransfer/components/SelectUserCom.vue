<template>
  <div>
    <el-select
      v-model="userId"
      filterable
      remote
      :remote-method="
        (query) => {
          remoteMethod(query);
        }
      "
      clearable
      :placeholder="placeholder"
      style="width: 100%"
      class="filter-item wth_180"
      @change="changeHandle"
    >
      <el-option
        v-for="item in userList"
        :key="item.id"
        :label="item.user_name"
        :value="item.id"
      />
    </el-select>
  </div>
</template>

<script>
import { GetUserList } from '@/api/kolPurchase/KolPickOrder'
export default {
  props: {
    onlyActive: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: '请选择转交用户'
    }
  },
  data() {
    return {
      userList: [],
      userId: ''
    }
  },
  methods: {
    changeHandle(val) {
      const obj = this.userList.find(v => v.id === val)
      if (obj) {
        this.$emit('userSelect', obj)
      }
    },
    remoteMethod(query) {
      if (query) {
        const params = {
          name: query,
          onlyActive: this.onlyActive
        }
        GetUserList(params).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.userList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.userList = []
      }
    },

    // 初始化数据
    initialize() {
      this.userId = ''
      this.userList = []
    }

  }
}
</script>
