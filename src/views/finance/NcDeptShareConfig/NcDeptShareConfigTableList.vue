
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="NcDeptShareConfig">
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
        <el-form-item label="分类" prop="type">
          <el-select
            v-trim
            v-model="formdata.type"
            filterable
            clearable
            placeholder="请选择分类"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_dept_type" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>

        <el-form-item label="部门" prop="dept_code">
          <el-select
            v-trim
            v-model="formdata.dept_code"
            filterable
            clearable
            placeholder="请选择部门"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_dept_share_demp" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="项目归属" prop="report_item_code">
          <el-select
            v-trim
            v-model="formdata.report_item_code"
            filterable
            clearable
            placeholder="请选择项目归属"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_dept_share_affiliation" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="分摊类型" prop="share_type">
          <el-select
            v-trim
            v-model="formdata.share_type"
            filterable
            clearable
            placeholder="请选择分摊类型"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_dept_share_type" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="是否全渠道" prop="channel_range">
          <el-select
            v-trim
            v-model="formdata.channel_range"
            filterable
            clearable
            placeholder="请选择"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in isAllchannelList" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
        </el-form-item>

        <el-form-item v-if="formdata.channel_range === 1" label="渠道范围" prop="channel_name">
          <el-select
            v-trim
            v-model="formdata.channel_name"
            filterable
            multiple
            clearable
            placeholder="请选择"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in channelRangeList" :label="item.channel_name" :key="item.channel_range" :value="item.channel_range"/>
          </el-select>
        </el-form-item>
        <el-form-item label="程十安店" prop="is_csa_contains">
          <el-select
            v-trim
            v-model="formdata.is_csa_contains"
            filterable
            clearable
            placeholder="请选择"
            style="width: 250px;"
            class="filter-item">
            <el-option v-for="item in baseInfo.nc_dept_share_csa_contains" :label="item.name" :key="item.value" :value="item.value"/>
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
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import {
  GetChannelRange,
  SaveNCDeptShareConfig
} from '@/api/NcDeptShareConfig/NcDeptShareConfigTableList'
export default {
  name: 'NcDeptShareConfigTableList',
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
      channelRangeList: [],
      isAllchannelList: [{ name: '是', value: 0 }, { name: '否', value: 1 }],
      rules: {
        type: [{
          required: true,
          message: '请选择分类',
          trigger: 'change'
        }],

        dept_code: [{
          required: true,
          message: '请选择部门',
          trigger: 'change'
        }],

        report_item_code: [{
          required: true,
          message: '请选择项目归属',
          trigger: 'change'
        }],

        share_type: [{
          required: true,
          message: '请选择分摊类型',
          trigger: 'change'
        }],

        channel_range: [{
          required: true,
          message: '请选择是否全渠道',
          trigger: 'change'
        }],

        channel_name: [{
          required: true,
          message: '请选择渠道范围',
          trigger: 'change'
        }],

        is_csa_contains: [{
          required: true,
          message: '请选择是否包含程十安店',
          trigger: 'change'
        }]

      }

    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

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
          'nc_dept_share_demp,nc_dept_share_affiliation,'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetBaseDataInt({
        codetypes:
          'nc_dept_type,nc_dept_share_type,nc_dept_share_csa_contains'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo.nc_dept_share_type = response.data.res_content.nc_dept_share_type
          this.baseInfo.nc_dept_share_csa_contains = response.data.res_content.nc_dept_share_csa_contains
          this.baseInfo.nc_dept_type = response.data.res_content.nc_dept_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetChannelRange({ type: 0 }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.channelRangeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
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
      this.formdata = deepClone(row.scopeRow)
      this.formdata.channel_name = this.formdata.channel_name ? this.formdata.channel_name.split(',') : ''
      if (this.formdata.channel_range === 0) {
        this.formdata.channel_name = []
      }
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
          slotProps.scopeRow.status = true // 删除标识
          SaveNCDeptShareConfig(slotProps.scopeRow).then(response => {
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
          FormData.status = false
          FormData.channel_name = FormData.channel_name ? FormData.channel_name.join(',') : ''
          SaveNCDeptShareConfig(FormData).then(res => {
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
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'nc_shop_scope_config_tbl',
          serviceCode: 'doc'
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
