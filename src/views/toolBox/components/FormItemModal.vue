<!--
 * @Author: etong
 * @Date: 2022-06-27 13:31:39
 * @LastEditTime: 2023-09-25 15:36:41
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\views\toolBox\components\FormItemModal.vue
 * Think first, Program later
-->
<template>
  <div class="">
    <el-alert
      :closable="false"
      :description="description"
      class="mg_bom_10"
      title="温馨提示"
      type="success"/>
    <el-form
      ref="send"
      :model="formdata"
      :rules="rules"
      label-position="right"
      label-width="100px"
    >
      <el-form-item label="通知方式" prop="send_contact">
        <el-select
          v-trim
          v-model="formdata.send_contact"
          class="w100"
          clearable
          filterable
          placeholder="通知方式"
        >
          <el-option
            v-for="item in baseInfo.warning_page_contact"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知人" prop="user_list">
        <el-select
          v-trim
          v-model="formdata.user_list"
          class="w100"
          clearable
          filterable
          multiple
          placeholder="通知人"
        >
          <el-option
            v-for="item in user_list"
            :key="item.id"
            :label="item.user_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="通知抄送人" prop="user_cc_list">
        <el-select
          v-trim
          v-model="formdata.user_cc_list"
          class="w100"
          clearable
          filterable
          multiple
          placeholder="通知抄送人"
        >
          <el-option
            v-for="item in user_list"
            :key="item.id"
            :label="item.user_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer text-right">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button
        :loading="subLoading"
        type="primary"
        @click="notifyHandler"
      >{{ formType > 1 ? '确认':'立即通知' }}</el-button>
    </div>
  </div>
</template>

<script>
import { GetBaseData, GetUserList } from '@/api/common'

export default {
  name: '',
  components: {
  },
  directives: {
  },
  props: {
    formType: {
      type: Number, // 1 即时通知 2 新建导出任务
      default: 1
    },
    queryType: {
      type: Number, // 0业务核心数据中心 1报表中心-图表 2报表中心-表格
      default: 0
    }
  },
  data() {
    return {
      subLoading: false,
      formdata: {
        send_contact: 'email',
        user_list: [],
        user_cc_list: []
      },
      rules: {
        send_contact: [
          {
            required: true,
            message: '请选择通知方式',
            trigger: 'change'
          }
        ],
        user_list: [
          {
            required: true,
            message: '请选择通知人',
            trigger: 'change'
          }
        ]
      },
      user_list: [],
      baseInfo: {}
    }
  },
  computed: {
    description() {
      return this.formType > 1 ? '数据导出确认后启动，需要一定耗时。完成后会通过指定方式提醒指定通知人。' : '此功能会将当前查询结果发送给指定通知人'
    }
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    /**
     * @description: 初始化数据
     * @return {*}
     */
    getInfo() {
      if (this.queryType == 2) {
        GetUserList().then(response => {
          if (+response.data.res_status_code === 0) {
            this.user_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
      GetBaseData({
        codetypes: 'warning_page_contact'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.$emit('handleCloseThat', true)
    },
    notifyHandler() {
      this.$emit('formItemHandler', Object.assign({}, this.formdata))
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
