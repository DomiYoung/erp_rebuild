
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="NcShopScopeConfig">
      <template slot="listTopRightOprSlots">
        <el-button v-waves type="primary" class="filter-item primary-btn hasIcon-btn" @click="handleAdd()" >新增</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleEdit(slotProps)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" loading @click.native="handleDelOpr(slotProps)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(slotProps)">
          <Log
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志" />
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="500px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="店铺" prop="nc_shop_no">
          <el-select
            v-trim
            v-model="formdata.nc_shop_no"
            filterable
            clearable
            placeholder="请选择店铺"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.ncShopList" :label="item.shop_name" :key="item.shop_no" :value="item.shop_no"/>
          </el-select>
        </el-form-item>

        <el-form-item label="店铺性质" prop="shop_nature">
          <el-select
            v-trim
            v-model="formdata.shop_nature"
            filterable
            clearable
            placeholder="请选择店铺性质"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_shop_scope_brand_nature" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="品牌" prop="shop_brand_no">
          <el-select
            v-trim
            v-model="formdata.shop_brand_no"
            filterable
            clearable
            placeholder="请选择品牌"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.ncShopBrandList" :label="item.brand_name" :key="item.brand_code" :value="item.brand_code"/>
          </el-select>
        </el-form-item>
        <el-form-item label="平台" prop="platform">
          <el-select
            v-trim
            v-model="formdata.platform"
            filterable
            clearable
            placeholder="请选择平台"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.ncPlatFromList" :label="item.platfrom_name" :key="item.platfrom_code" :value="item.platfrom_code"/>
          </el-select>
        </el-form-item>
        <el-form-item label="参与分摊" prop="is_share">
          <el-select
            v-trim
            v-model="formdata.is_share"
            filterable
            clearable
            placeholder="请选择"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_shop_scope_config" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { deepClone } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import {
  SaveShopScopeConfig,
  GetDistinctNCShopName,
  GetPlatfromBase,
  GetShopBrandBase
} from '@/api/NcShopScopeConfig/NcShopScopeConfigTableList'
export default {
  name: 'NcShopScopeConfigTableList',
  components: {
    CommonList,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      loading: false,
      dialogVisible: false,
      title: '',
      logData: {},
      isCustom: true,
      formdata: {},
      baseInfo: {},
      rules: {
        nc_shop_no: [{
          required: true,
          message: '请选择店铺',
          trigger: 'change'
        }],

        shop_nature: [{
          required: true,
          message: '请选择店铺性质',
          trigger: 'change'
        }],

        shop_brand_no: [{
          required: true,
          message: '请选择品牌',
          trigger: 'change'
        }],

        platform: [{
          required: true,
          message: '请选择平台',
          trigger: 'change'
        }],

        is_share: [{
          required: true,
          message: '请选择是否分摊',
          trigger: 'change'
        }]

      }

    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    deepClone,

    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'nc_shop_scope_brand_nature,nc_shop_scope_config'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo.nc_shop_scope_brand_nature = response.data.res_content.nc_shop_scope_brand_nature
          this.baseInfo.nc_shop_scope_config = response.data.res_content.nc_shop_scope_config
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // nc店铺
      await GetDistinctNCShopName().then(response => {
        this.baseInfo.ncShopList = response.data.res_content
      })
      // 商铺平台
      await GetPlatfromBase().then(response => {
        this.baseInfo.ncPlatFromList = response.data.res_content
      })
      // 商铺品牌
      await GetShopBrandBase().then(response => {
        this.baseInfo.ncShopBrandList = response.data.res_content
      })
    },

    /**
      * @description: 新增
      * @return {*}
      */
    handleAdd() {
      this.dialogVisible = true
      this.title = '新增'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },

    /**
       * @description: 编辑
       * @param {*} row
       * @return {*}
       */
    handleEdit(row) {
      this.dialogVisible = true
      this.title = '编辑'
      console.log('我是编辑的数据', row)
      this.formdata = deepClone(row.scopeRow)
      this.formdata.is_share = String(row.scopeRow.is_share)
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    /**
         * @description: 删除
         * @return {*}
         */
    handleDelOpr(slotProps) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          slotProps.scopeRow.deleted = true // 删除标识
          console.log('删除----', slotProps.scopeRow)
          SaveShopScopeConfig(slotProps.scopeRow).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 点击提交
     * @return {*}
     */
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          let FormData = null
          FormData = { ...this.formdata }
          console.log('我是新增', FormData)
          SaveShopScopeConfig(FormData).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    // 打开操作日志
    handleOpenLog(row) {
      console.log('打开操作日志', row.scopeRow)
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'nc_shop_scope_config_tbl',
          serviceCode: 'nc'
        }
      }
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

.tipsHgiht{
  height: 500px
}
.dialogHeight{
  height: 72vh;
  overflow: auto;
}
</style>
