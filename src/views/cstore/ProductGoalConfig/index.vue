<!--
 * @Descripttion: 目标配置
 * @Author: etong
 * @Date: 2023-06-20 17:25:45
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-01 11:15:35
-->
<template>
  <div class="app-container padding-10-container">
    <el-tabs v-model="activeName" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="类目目标配置" name="ProductBusinessPropertyConfig">
        <keep-alive>
          <CommonList v-if="activeName=='ProductBusinessPropertyConfig'" ref="commonList" :offset-y="60" :table-height="tableHeight" module-prop="erp" doc-model-prop="ProductBusinessPropertyConfig" @handleGetListCb="handleGetListCb">
            <template slot="listTopRightOprSlots">
              <el-button v-if="checkPermissionByMeta('createPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
              <el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                @click="handleImport()">导 入</el-button>
            </template>
            <template slot="goal_value" slot-scope="slotProps">
              <el-input-number
                v-model="slotProps.row.goal_value"
                :min="0"
                :controls="false"
                clearable
                class="w100 inputNum"
                @change="handleChange($event,slotProps.row,'goal_value')" />
            </template>
            <template slot="goods_grossprofit_value" slot-scope="slotProps">
              <el-input-number
                v-model="slotProps.row.goods_grossprofit_value"
                :min="0"
                :controls="false"
                clearable
                class="w100 inputNum"
                @change="handleChange($event,slotProps.row,'goods_grossprofit_value')" />
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="平台货品ID目标配置" name="ProductGoalConfig">
        <keep-alive>
          <CommonList v-if="activeName=='ProductGoalConfig'" ref="commonList" :offset-y="60" :table-height="tableHeight" module-prop="erp" doc-model-prop="ProductGoalConfig">
            <template slot="listTopRightOprSlots">
              <el-button v-if="checkPermissionByMeta('createPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
              <el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                @click="handleImport()">导 入</el-button>
            </template>
            <template slot="goal_value" slot-scope="slotProps">
              <el-input-number
                v-model="slotProps.row.goal_value"
                :min="0"
                :controls="false"
                clearable
                class="w100 inputNum"
                @change="handleChange($event,slotProps.row,'goal_value')" />
            </template>
            <template slot="goods_grossprofit_value" slot-scope="slotProps">
              <el-input-number
                v-model="slotProps.row.goods_grossprofit_value"
                :min="0"
                :controls="false"
                clearable
                class="w100 inputNum"
                @change="handleChange($event,slotProps.row,'goods_grossprofit_value')" />
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>

    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      :temp_code="temp_code"
      @submitFile="refresh"
    />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import waves from '@/directive/waves'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import FormApis from '@/api/commonPage/commonForm.js'

export default {
  name: 'ProductGoalConfig',
  components: {
    CommonList,
    UploadTemplateDetail

  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      activeName: 'ProductBusinessPropertyConfig',
      list: [],
      tableHeight: 0
    }
  },
  computed: {
    temp_code() {
      return this.activeName === 'ProductBusinessPropertyConfig' ? 'ProductBusinessPropertyImport' : 'ProductGoalConfigImport'
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    checkPermissionByMeta,
    
    /**
     * @description: 计算列表高度方法
     * @return {*}
     */
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonList.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 95
    },

    /**
     * @description: 列表回调事件
     * @return {*}
     */
    handleGetListCb(data) {
      const list = data.list.map(item => {
        item['isHovered' + item.id] = false
        return item
      })
      this.$set(this, 'list', list)
      this.resizeTable()
    },

    /**
     * @description: 新建
     * @return {*}
     */
    handleCreate() {
      this.$refs.commonList.$refs.commonListSearch.handleCreate()
    },

    /**
     * @description: 刷新列表
     * @return {*}
     */
    refresh() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },

    /**
     * @description: 导入
     * @return {*}
     */
    handleImport() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },

    /**
     * @description: 导出
     * @return {*}
     */
    handleExport() {
      this.$refs.commonList && this.$refs.commonList.handleExport()
    },

    /**
     * @description: tab页切换事件
     * @return {*}
     */
    handleTabClick() {
      this.$nextTick(() => {
        this.resizeTable()
      })
    },

    /**
     * @description: 金额变更函数：调用详情保存接口进行数据存储
     * @param {*} val 变更值
     * @param {*} row 当前行数据
     * @param {*} filed_code 标识当前变更（保存入参）字段
     * @return {Array} sumList
     */
    handleChange(val, row, filed_code) {
      const formdata = {
        ...row
      }
      formdata[filed_code] = val
      const formData = {
        docModel: this.activeName,
        'formData': JSON.stringify({ ...formdata, ...{ detail_list: [], delete_ids: '' }})
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      FormApis.SaveDocument(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.refresh()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }

}
</script>

