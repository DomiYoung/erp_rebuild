<!--
 * @Descripttion: 主赠品配置清单
 * @Author: etong
 * @Date: 2022-04-22 10:39:10
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-13 13:35:11
-->
<template>
  <div>
    <CommonList :ref="commonListRef" :offset-y="offsetY" :module-prop="modules" :model-code="activeName" >
      <template slot="listTopRightOprSlots">
        <el-button v-if="checkPermissionByMeta('createPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleOpenDialog">新建</el-button>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="handleImport()">导 入</el-button>
      </template>
    </CommonList>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisible" :append-to-body="true" title="新增" width="800px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="产品编码" prop="wdt_spec_no">
          <el-select v-model="formdata.wdt_spec_no" :remote-method="remoteMethod" class="w100" remote clearable placeholder="请选择" filterable @change="changeGoods">
            <el-option v-for="item in wdtSpecNoList" :key="item.key" :label="item.key" :value="item.key" class="w100"/>
          </el-select>
        </el-form-item>
        <el-form-item label="产品名称">
          <el-input v-trim v-model="formdata.goods_name" disabled />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      :temp_code="tempCode"
      @submitFile="refresh"
    />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import FormApis from '@/api/commonPage/commonForm.js'
import Apis from '@/api/financialManagement/freeGoodsConfig.js'
import waves from '@/directive/waves'
import _ from 'lodash'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'

export default {
  name: 'FreeGoodsConfigList',
  directives: { waves },
  components: {
    CommonList,
    UploadTemplateDetail
  },

  props: {
    activeName: {
      type: String,
      default: 'GetFreeGoodsConfigMainList'
    }
  },

  data() {
    return {
      modules: 'erp',
      dialogVisible: false,
      formdata: {},
      btnLoading: false,
      ruleForm: {
        wdt_spec_no: [{ required: true, message: '请选择产品编码', trigger: 'change' }]
      },
      wdtSpecNoList: [],
      offsetY: 80
    }
  },

  computed: {
    tempCode() {
      return this.activeName === 'GetFreeGoodsConfigMainList' ? 'FreeGoodsConfigMain' : 'FreeGoodsConfigFree'
    },

    main_product_flag() {
      return this.activeName === 'GetFreeGoodsConfigMainList' ? 1 : 2
    },

    commonListRef() {
      return 'commonList' + this.main_product_flag
    }
  },

  methods: {
    checkPermissionByMeta,
    handleOpenDialog() {
      this.dialogVisible = true
      this.$set(this, 'formdata', {})
      this.$set(this, 'wdtSpecNoList', [])
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    remoteMethod(query) {
      if (query && query.length > 2) {
        this.GetGoodsList(query)
      } else {
        this.wdtSpecNoList = []
      }
    },

    GetGoodsList: _.debounce(async function(wdt_goods_no) {
      try {
        const res = await Apis.GetLikeGoodsList({
          wdt_goods_no
        })
        if (+res.data.res_status_code === 0) {
          this.wdtSpecNoList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    changeGoods(val) {
      this.formdata.goods_name = this.wdtSpecNoList.filter(item => item.key === val)[0].value
    },

    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const { wdt_spec_no } = this.formdata
          const formData = {
            docModel: 'FreeGoodsConfig',
            'formData': JSON.stringify({ wdt_spec_no, main_product_flag: this.main_product_flag })
          }
          const params = {
            module: this.modules,
            params: { ...formData }
          }
          this.btnLoading = true
          FormApis.SaveDocument(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.handleCloseDialog()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).finally(() => {
            this.btnLoading = false
          })
        }
      })
    },

    handleImport() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },

    handleExport() {
      this.$refs[this.commonListRef].handleExport()
    },

    handleCloseDialog() {
      this.dialogVisible = false
      this.refresh()
    },

    refresh() {
      this.$refs[this.commonListRef].handleFilter()
    }
  }
}
</script>
