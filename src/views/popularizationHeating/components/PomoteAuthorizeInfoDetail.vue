<template>
  <div>
    <el-dialog v-if="isShow" :visible.sync="isShow" :close-on-click-modal="false" :append-to-body="true" :title="(isLaunchPermission || isPromotionPermission)?'编辑':'查看'" width="1000px">
      <div v-loading="detailLoading">
        <el-form ref="formInfo" :model="formdata" :rules="rules" label-position="right" label-width="110px">
          <div>
            <el-divider content-position="left">视频授权详情</el-divider>
            <el-row>
              <el-col :span="8">
                <el-form-item label="推广号">
                  <el-input v-trim v-model="formdata.work_no" class="filter-item w100" clearable disabled placeholder="推广号"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="博主名称" >
                  <el-input v-trim v-model="formdata.nick_name" class="filter-item w100" clearable disabled placeholder="博主名称"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="推广商品" prop="wdt_spec_no_list">
                  <el-select
                    v-trim
                    v-model="formdata.wdt_spec_no_list"
                    :disabled="isPromotionPermission?false:true"
                    class="filter-item w100"
                    multiple
                    clearable
                    filterable
                    placeholder="推广商品">
                    <el-option v-for="item in formdata.product_list" :key="item.wdt_spec_no" :label="item.goods_name" :value="item.wdt_spec_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="平台">
                  <el-input v-trim v-model="formdata.plateform_name" class="filter-item w100" clearable disabled placeholder="平台"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="推广类型">
                  <el-input v-trim v-model="formdata.promote_type_name" class="filter-item w100" clearable disabled placeholder="推广类型"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="推广金额">
                  <el-input v-trim v-model="formdata.cost" class="filter-item w100" clearable disabled placeholder="推广金额"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="授权开始时间" prop="authorize_begin_time">
                  <el-date-picker
                    v-trim
                    v-model="formdata.authorize_begin_time"
                    :disabled="isPromotionPermission?false:true"
                    type="date"
                    clearable
                    style="width: 100%;"
                    class="filter-item"
                    format="yyyy-MM-dd "
                    value-format="yyyy-MM-dd"
                    placeholder="授权开始时间"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="授权结束时间" prop="authorize_end_time">
                  <el-date-picker
                    v-trim
                    v-model="formdata.authorize_end_time"
                    :disabled="isPromotionPermission?false:true"
                    type="date"
                    clearable
                    style="width: 100%;"
                    class="filter-item"
                    format="yyyy-MM-dd "
                    value-format="yyyy-MM-dd"
                    placeholder="授权结束时间"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="发布链接" prop="publish_link">
                  <el-input v-trim v-model="formdata.publish_link" class="filter-item w100" clearable disabled placeholder="发布链接"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col>
                <el-form-item label="授权凭证" prop="attachment_list">
                  <UploadFile
                    :files="formdata.attachment_list"
                    :is-allow="isPromotionPermission?true:false"
                    :max-files="999"
                    :version="2"
                    accepted-files=".jpg,.gif,.png,.pdf"
                    @changeFile="uploadFile"
                    @changeFileList="uploadFileList"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </div>
          <div v-if="isLaunchPermission">
            <el-divider content-position="left">视频使用详情</el-divider>
            <el-row>
              <el-col :span="10">
                <el-form-item label="合同编码" prop="contract_no">
                  <el-input v-trim v-model="formdata.contract_no" class="filter-item w100" clearable placeholder="合同编码"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="视频处理状态" prop="handle_status">
                  <el-select v-trim v-model="formdata.handle_status" class="filter-item w100" clearable filterable placeholder="推广平台" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.celeb_promote_authorize_handle_status" :key="+item.value" :label="item.name" :value="+item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="16">
                <el-form-item label="视频处理说明" prop="handle_remark">
                  <el-input v-trim v-model="formdata.handle_remark" :row="3" type="textarea" class="filter-item w100" clearable placeholder="视频处理说明"/>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </el-form>
        <div slot="footer" class="dialog-footer text-right">
          <el-button @click="isShow = false">取消</el-button>
          <el-button v-if="isLaunchPermission||isPromotionPermission" :loading="submitLoading" type="primary" @click="handleSubmit()">保存</el-button>
        </div>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import { EditPomoteAuthorizeInfo, GetPomoteAuthorizeEditInfo } from '@/api/popularizationHeating'
import { deepClone, parseTime } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import { CheckContractNo } from '@/api/media'// 校验合同号

export default {
  name: 'PomoteAuthorizeInfoDetail',
  components: {
    UploadFile
  },
  data() {
    var validatecontract = (rule, value, callback) => {
      console.log('value', value)
      if (!value) {
        // callback(new Error('请输入合同号'))
      } else {
        CheckContractNo({ contract_no: value }).then(response => {
          if (response.data.res_status_code == 0) {
            callback()
          } else {
            callback(new Error(response.data.res_message))
          }
        })
      }
    }
    return {
      isShow: false,
      formdata: {

      },
      rules: {
        wdt_spec_no_list: [{ required: true, message: '请选择推广商品', trigger: 'change' }],
        authorize_begin_time: [{ required: true, message: '请选择授权开始时间', trigger: 'change' }],
        authorize_end_time: [{ required: true, message: '请选择授权结束时间', trigger: 'change' }],
        attachment_list: [{ required: true, message: '请选择授权凭证', trigger: 'change' }],
        contract_no: [{ validator: validatecontract, trigger: 'blur' }],
        handle_remark: [{ required: true, message: '请输入视频处理说明', trigger: 'blur' }]
      },
      submitLoading: false,
      isLaunchPermission: checkPermissionByMeta('video_authorize_launch', this.$route.meta.page_functions) === '9', // 投放专员
      isPromotionPermission: checkPermissionByMeta('video_authorize_celeb', this.$route.meta.page_functions) === '9', // 媒介专员
      detailLoading: false,
      baseInfo: {}
    }
  },
  created() {
    this.getInfo()
    console.log(checkPermissionByMeta('video_authorize_launch', this.$route.meta.page_functions))
    console.log(checkPermissionByMeta('video_authorize_celeb', this.$route.meta.page_functions))
  },
  methods: {
    deepClone,
    checkPermissionByMeta,
    parseTime,
    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_promote_authorize_handle_status'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpenDialog(row) {
      this.isShow = true
      this.detailLoading = true
      GetPomoteAuthorizeEditInfo({
        id: row.id
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const formdata = response.data.res_content
          formdata.authorize_begin_time = parseTime(formdata.authorize_begin_time, '{y}-{m}-{d}')
          formdata.authorize_end_time = parseTime(formdata.authorize_end_time, '{y}-{m}-{d}')
          this.$set(this, 'formdata', formdata)
          this.$nextTick(() => {
            this.$refs.formInfo && this.$refs.formInfo.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.detailLoading = false
      })
    },
    uploadFile(i) {
      this.$set(this.formdata, 'attachment_list', i)
    },
    uploadFileList(i) {
      this.$set(this.formdata, 'attachment_list', i)
    },
    handleSubmit() {
      this.$refs.formInfo.validate((valid) => {
        if (valid) {
          this.submitLoading = true
          EditPomoteAuthorizeInfo({
            ...this.formdata
          }).then((response) => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.isShow = false
              this.$emit('handlerSuccess')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.submitLoading = false
          })
        }
      })
    }
  }
}
</script>

