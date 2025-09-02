<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-06-26 16:10:09
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-22 10:53:33
 * @FilePath: \oak\src\views\kolPurchase\CelebKolStorageModule\index.vue
 * @Description: 推广SRM入库列表
-->
<template>
  <div>
    <CommonList ref="commonList" module-prop="celeb" doc-model-prop="CelebKolStorageModule">
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <div v-for="(item,index) in sendStorageList" :key="index">
          <el-dropdown-item v-if="item.storageType === 2?item.isShow && slotProps.scopeRow.has_annex_url:currentIsShow(slotProps.scopeRow,item.storageType)" :icon="item.icon" size="mini" @click.native="handleClick(slotProps.scopeRow,item.storageType)">
            <span>{{ item.name }}</span>
          </el-dropdown-item>
        </div>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { SendSrmOrNcStorage } from '@/api/kolPurchase/CelebKolStorageModule'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'CelebKolStorageModuleList',
  components: {
    CommonList
  },

  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  computed: {
    sendStorageList() {
      const downloadPermission = this.checkPermissionByMeta('download', this.$route.meta.page_functions) === '9'
      const sendStorageList = [
        {
          storageType: 0,
          name: '推送NC',
          icon: 'el-icon-s-promotion'
        },
        {
          storageType: 1,
          name: '推送SRM',
          icon: 'el-icon-s-promotion'
        },
        {
          storageType: 2,
          name: '下载支付明细',
          icon: 'el-icon-download',
          isShow: downloadPermission // 是否有下载权限: 有下载权限并且当前行has_annex_url等于1则展示下载按钮
        }
      ]
      return sendStorageList
    }
  },
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 判断是否展示推送菜单项
     * @param {Object}row - 当前行数据
     * @param {String}storageType - 菜单项唯一键
     * @return {*}
     */
    currentIsShow(row, storageType) {
      return (storageType === 0 && [0, 9].includes(row.push_status_nc)) || // 推送NC: NC推送状态为"待推送/推送失败"
      (storageType === 1 && [0, 9].includes(row.push_status_srm)) // 推送SRM: SRM推送状态为"待推送/推送失败"
    },

    /**
     * @description: 判断是否展示推送菜单项
     * @param {Object}row - 当前行数据
     * @param {String}storageType - 菜单项唯一键
     * @return {*}
     */
    handleClick(row, storageType) {
      if (storageType < 2) {
        this.handleSendSrmOrNcStorage(row, storageType)
      } else {
        window.open(this.BASE_CDN_API + row.annex_url)
      }
    },

    /**
     * @description: 判断是否展示推送菜单项
     * @param {Object}row - 当前行数据
     * @param {String}storageType - 菜单项唯一键
     * @return {*}
     */
    handleSendSrmOrNcStorage(row, storageType) {
      const { storage_no: storageNo } = row
      SendSrmOrNcStorage({
        storageNo,
        storageType
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '推送成功！'
          })
          this.handleGetList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 刷新列表页
     * @param {*}
     * @return {*}
     */
    handleGetList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    }
  }
}
</script>
