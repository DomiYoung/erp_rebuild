<template>
  <div style="padding:20px">
    <el-form ref="formData" :model="formData" style="position: relative;">
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="1"
        :data="formData.list"
        :height="200"
        border
        fit
        stripe
        highlight-current-row
        header-cell-class-name="headerstyle2"
      >
        <el-table-column v-if="+flag != 3" align="center" type="index"/>
        <el-table-column v-if="+flag != 3" width="50" align="center">
          <!-- 删除按钮 -->
          <template v-if="+flag != 3" slot-scope="scope">
            <i
              class="el-icon-delete cp"
              @click.prevent="listRowDel( scope.row, scope.$index )"
            ></i>
          </template>
        </el-table-column>
        <!-- 品牌 -->
        <el-table-column label="品牌" prop="brand_code" align="left">
          <template slot-scope="scope">
            <span v-if="+flag===3">{{ scope.row.brand_new_name }}</span>
            <el-form-item v-else :prop="`list[${scope.$index}].brand_code`" :rules="[{ required: true, message: '请选择品牌', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-select v-trim v-model="scope.row.brand_code" class="text-right w100" size="mini" placeholder="请选择品牌" filterable clearable @change="handleChange($event, 'brand_code',scope.row)">
                <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <!-- 授权方 -->
        <el-table-column label="授权方" prop="authorizer" align="left">
          <template slot-scope="scope">
            <span v-if="+flag===3">{{ scope.row.authorizer }}</span>
            <el-form-item v-if="+flag != 3 && scope.row.brand_code" :prop="`list[${scope.$index}].authorizer`" :rules="[{ required: true, message: '请选择授权方', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-select v-trim v-model="scope.row.authorizer" class="text-right w100" size="mini" placeholder="请选择授权方" filterable clearable @change="handleChange($event,'authorizer',scope.row)">
                <el-option v-for="item in authorizationList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>

        <!-- 模板类型 -->
        <el-table-column label="模板类型" width="160" prop="template_type" align="center">
          <template slot-scope="scope">
            <span v-if="+flag===3">
              <span v-for="o in templateTypeList" :key="o.value">
                {{ o.value == scope.row.template_type ? o.name : '' }}
              </span>
            </span>
            <el-form-item v-if="+flag != 3 && scope.row.brand_code" :prop="`list[${scope.$index}].template_type`" :rules="[{ required: true, message: '请选择模板类型', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-select v-if="scope.row.typeList && scope.row.typeList.length > 1" v-trim v-model="scope.row.template_type" filterable class="text-right w100" size="mini" placeholder="请选择模板类型" clearable @change="handleChange($event,'template_type',scope.row)">
                <el-option v-for="item in scope.row.typeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <span v-if="scope.row.typeList && scope.row.typeList.length == 1">
                <span v-for="o in templateTypeList" :key="o.value">
                  {{ o.value == scope.row.template_type ? o.name : '' }}
                </span>
              </span>
            </el-form-item>
          </template>
        </el-table-column>

        <!-- 授权期限 -->
        <el-table-column label="授权期限" prop="expire_time" align="center">
          <template slot-scope="scope">
            <span v-if="+flag===3 && scope.row.expire_time_start && scope.row.expire_time_end">{{ scope.row.expire_time_start+ ' ~ ' + scope.row.expire_time_end }}</span>
            <el-form-item v-if="+flag != 3 && scope.row.brand_code" :prop="`list[${scope.$index}].expire_time`" :rules="[{ required: true, message: '请选择授权期限', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <!-- :picker-options="scope.row.pickerOptions" -->
              <el-date-picker
                v-trim v-model="scope.row.expire_time"
                type="daterange"
                range-separator="~"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                @blur="handleChange($event,'expire_time',scope.row)"/>
            </el-form-item>
          </template>
        </el-table-column>

        <!-- 预览 -->
        <el-table-column label="预览" width="80" align="center">
          <template slot-scope="scope" >
            <el-link v-if="scope.row.brand_code" :disabled="scope.row.loading" @click="handlePreview(scope.row,scope.$index)">预览</el-link>
          </template>
        </el-table-column>

        <!-- 下载授权书 -->
        <el-table-column v-if="+flag === 3 && (objInfo.status == '20' || objInfo.status == '100')" label="下载授权书" width="100" align="center">
          <template slot-scope="scope">
            <el-link :href="BASE_CDN_API+scope.row.path" target="_blank">
              下载
            </el-link>
          </template>
        </el-table-column>

        <!-- 作废 -->
        <el-table-column v-if="+flag === 3 && (objInfo.status == '20' || objInfo.status == '100') && checkPermissionByMeta('invalid',$route.meta.page_functions)=='9'" label="作废" width="100" align="center">
          <template slot-scope="scope">
            <el-link :disabled="scope.row.is_invalid == 1 || scope.row.status_name_name == '已过期'" target="_blank" @click="!scope.row.is_invalid && handleInvalid(scope.row)">
              {{ scope.row.status_name_name == '已过期' ? '已过期': scope.row.is_invalid ? '已作废' : '作废' }}
            </el-link>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
  </div>
</template>

<script>
import { GetBaseDataByCodetype } from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import { GetOrganization, GetBrandInfoAuthorizationWithFilter, PreviewAuthorization, GetTemplate, GetExpireTimeEnd, BecomeInvalid } from '@/api/brand'
import Apis from '@/api/commonPage/commonList.js'
import { deepClone, parseTime } from '@/utils/index'
const active_time = parseTime(new Date(new Date().getTime() + 1 * 24 * 60 * 60 * 1000), '{y}-{m}-{d}') // 明天

export default {
  name: 'AuthorizationInfo',
  components: {
    CommonTable
  },
  props: {
    flag: {
      type: Number,
      default: 1
    },
    checkForm: {
      type: Function,
      default: null
    },
    objInfo: {
      type: Object,
      default: null
    },
    authInfoList: {
      type: Array,
      default: null
    },
    refresh: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      listLoading: false,
      detailId: +this.$route.query.id,
      list: [], // 原数组
      total: 0,
      fieldConf: {},
      formData: {
        list: [
          {
            brand_code: '',
            expire_time: []
          }
        ]
      },
      templateTypeList: [], // 模板类型
      authorizationList: [], // 授权方
      brandList: [], // 品牌
      docModel: 'BrandAuthApplicationOrder',
      module: 'brdms'
    }
  },
  watch: {
    'formData.list': {
      handler(val) {
        if (val && val.length > 0) {
          val.forEach((item, index) => {
            if (item.expire_time_start == '1970-01-01') {
              this.$set(item, 'expire_time', [])
            }
            if (item.expire_time) {
              this.$set(item, 'expire_time_start', item.expire_time[0])
              this.$set(item, 'expire_time_end', item.expire_time[1])
            } else {
              this.$set(item, 'expire_time', [])
              if (this.flag === 3 || this.flag === 2) {
                this.$set(item, 'expire_time',
                  item.expire_time_start_yyyymmdd
                    ? [item.expire_time_start_yyyymmdd, item.expire_time_end_yyyymmdd] : [this.parseTime(item.expire_time_start, '{y}-{m}-{d}'), this.parseTime(item.expire_time_end, '{y}-{m}-{d}')])
              }
            }
          })
        }
      },
      deep: true,
      immediate: true
    },
    'objInfo': {
      handler(val) {
        if (val && (val.shop || val.in_channel)) {
          if (this.flag === 4 && val.detail_list) this.formData.list = deepClone(val.detail_list)
          this.formData.list.forEach(item => {
            if (item.brand_code && this.flag !== 3) {
              this.getTemplateType(item.brand_code, item)
            }
          })
        }
      },
      deep: true,
      immediate: true
    },
    'refresh': {
      handler(val) {
        if (val) {
          this.getList()
        }
      }
    }
  },
  created() {
    this.getInfo()
    if (this.detailId && this.flag !== 4) {
      this.getList()
    }
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    parseTime,
    getInfo() {
      // 授权方下拉列表
      GetOrganization().then(response => {
        if (response.data.res_status_code === '0') {
          this.authorizationList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询品牌信息(总代，自有)
      GetBrandInfoAuthorizationWithFilter().then(response => {
        if (response.data.res_status_code === '0') {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'authorize_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.templateTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取已存在的授权书结束日期
    getExpireTime(row) {
      GetExpireTimeEnd({ authorization_shop: this.objInfo.authorization_shop, brand_code: row.brand_code, shop_no: this.objInfo.shop, out_channel: this.objInfo.out_channel, in_channel: this.objInfo.in_channel, template_type: row.template_type }).then(response => {
        if (response.data.res_status_code === '0') {
          const expireTimeEnd = response.data.res_content
          // this.$set(row, 'pickerOptions', {
          //   disabledDate(time) {
          //     return parseTime(time.getTime()) < expireTimeEnd
          //   }
          // })
          if ((this.flag === 2 && !row['expire_time'].length && !row.id) || (this.flag !== 3 && this.flag !== 2)) {
            if (expireTimeEnd) {
              row.expire_time = [expireTimeEnd, this.timeTransformation(expireTimeEnd, 3)]
            } else {
              row.expire_time = [active_time, this.timeTransformation(active_time, 3)]
            }
            this.$set(row, 'expire_time_start', row.expire_time[0])
            this.$set(row, 'expire_time_end', row.expire_time[1])
          }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取授权书模板类型
    getTemplateType(e, row) {
      GetTemplate({ brand_code: e }).then(response => {
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content
          this.$set(row, 'typeList', [])
          list.forEach(o => {
            this.templateTypeList.forEach(t => {
              if (o == t.value) {
                row.typeList.push(t)
              }
            })
          })
          if (row.typeList && row.typeList.length === 1) {
            row.template_type = row.typeList[0].value
          }
          this.getExpireTime(row)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQueryData = {
        DocModel: this.docModel,
        Query: {
          id: this.detailId
        }
      }
      this.listQueryData = listQueryData
      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      Apis.GetDocumentPageList({
        ...params
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          Object.assign(this._data, {
            'list': data_list,
            'total': total_count,
            'fieldConf': field_conf
          })
          this.formData.list = deepClone(data_list)
          this.$nextTick(() => {
            if (this.flag === 5) {
              const list = []
              this.list.forEach((item, index) => {
                const form = {
                  brand_code: item.brand_code,
                  expire_time_start: item.expire_time_start,
                  expire_time_end: item.expire_time_end,
                  authorizer: item.authorizer,
                  template_type: item.template_type
                }
                list.push(form)
              })
              this.formData.list = deepClone(list)
              this.formData.list.forEach((item, index) => {
                this.$set(item, 'typeList', [])
                this.getTemplateType(item.brand_code, item)
              })
              this.formData.list.push({
                brand_code: '',
                expire_time: []
              })
            }
          })
          if (this.flag !== 3) {
            this.formData.list.forEach((item, index) => {
              this.$set(item, 'typeList', [])
              this.getTemplateType(item.brand_code, item)
            })
            this.formData.list.push({
              brand_code: '',
              expire_time: []
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    listRowDel(row, index) {
      if (this.formData.list.length > 1) {
        this.formData.list = this.formData.list.filter((item, ind) => {
          if (item.id) {
            this.$emit('getIeleteIds', row.id)
            return item.id !== row.id
          } else {
            return ind !== index
          }
        })
      }
    },
    handleChange(e, name, row) {
      if (name === 'brand_code' && e) {
        if (!this.formData.list.find(item => !item.brand_code)) {
          this.formData.list.push({
            brand_code: '',
            expire_time: []
          })
        }
        // 获取授权书模板类型
        this.getTemplateType(e, row)
      } else if (name === 'template_type') {
        this.getExpireTime(row)
      } else if (name === 'expire_time') {
        this.$set(row, 'expire_time_start', row.expire_time[0])
        this.$set(row, 'expire_time_end', row.expire_time[1])
      }
      this.$forceUpdate()
    },
    previewAuth(row) {
      const obj = {}
      const { chapter_type, in_channel, shop, authorization_shop, out_channel, wangwang_id, company_name, client_url } = this.objInfo
      this.$set(obj, 'chapter_type', chapter_type)
      this.$set(obj, 'in_channel', in_channel)
      this.$set(obj, 'shop', shop)
      this.$set(obj, 'authorization_shop', authorization_shop)
      this.$set(obj, 'out_channel', out_channel)
      this.$set(obj, 'wangwang_id', wangwang_id)
      this.$set(obj, 'company_name', company_name)
      this.$set(obj, 'client_url', client_url)
      this.$set(obj, 'detail_list', [{ ...row }])
      this.$set(row, 'loading', true)
      PreviewAuthorization(obj).then(res => {
        this.$set(row, 'loading', false)
        if (res.data.res_status_code === '0') {
          const url = res.data.res_content
          window.open(this.BASE_CDN_API + url)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getChangeList() {
      const list = []

      this.formData.list.forEach((item, index) => {
        // 编辑时新增
        if (!item.id && item.brand_code) {
          list.push(item)
        }
        var oldItem = this.list.find((m) => m.id === item.id)

        let isUpdate = false
        for (const key in oldItem) {
          if (key === 'expire_time_start') {
            const time_start = parseTime(oldItem['expire_time_start'], '{y}-{m}-{d}') !== item['expire_time_start']
            if (time_start) {
              isUpdate = true
              break
            }
          } else if (key === 'expire_time_end') {
            const time_end = parseTime(oldItem['expire_time_end'], '{y}-{m}-{d}') !== item['expire_time_end']
            if (time_end) {
              isUpdate = true
              break
            }
          } else if (item[key] !== oldItem[key]) {
            isUpdate = true
            break
          }
        }
        if (isUpdate) {
          list.push(item)
        }
      })
      return list
    },
    // 预览
    handlePreview(row, index) {
      if (this.flag < 3) {
        const list = []
        list.push(this.check(index), this.checkForm('ruleForm'))
        Promise.all(list).then(() => {
          this.previewAuth(row)
        }
        ).catch(e => {
          return e
        })
      } else {
        this.previewAuth(row)
      }
    },
    check(index) {
      // 校验单行授权信息
      return new Promise((resolve) => {
        const propList = [`list[${index}].brand_code`, `list[${index}].authorizer`, `list[${index}].template_type`, `list[${index}].expire_time`]
        Promise.all(propList.map(item => {
          const p = new Promise((resolve1) => {
            this.$refs['formData'].validateField(item, valid => {
              resolve1(valid)
            })
          })
          return p
        })).then((data) => {
          if (data.every(v => !v)) {
            // 都为空字符串，证明校验成功
            resolve()
          }
        }).catch(e => {
          return e
        })
      })
    },
    submitForm() {
      // 校验授权信息表单
      return new Promise((resolve, reject) => {
        if (this.formData.list.length > 1) {
          this.formData.list = this.formData.list.filter(item => item.brand_code)
        }
        this.$nextTick(() => {
          this.$refs['formData'].validate(valid => {
            if (valid) {
              if (this.flag === 2) {
                // 只提交修改的明细行
                this.$emit('getAuthorizationInfo', this.getChangeList())
              } else {
                this.$emit('getAuthorizationInfo', this.formData.list)
              }
              resolve()
            } else reject()
          })
        })
      })
    },
    // 获取指定日期n月后的时间
    computeYmd(val, n) {
      const str = val.split('-')
      const d = new Date(str[0], str[1], str[2])
      // 因为getMonth()获取的月份的值只能在0~11之间所以我们在进行setMonth()之前先给其减一
      d.setMonth((d.getMonth() - 1) + n)
      const yy1 = d.getFullYear()
      let mm1 = d.getMonth() + 1
      let dd1 = d.getDate() - 1
      if (dd1 == 0) {
        mm1 = parseInt(mm1) - 1
        const new_date = new Date(yy1, mm1, 1)
        dd1 = (new Date(new_date.getTime() - 1000 * 60 * 60 * 24)).getDate()
      }
      if (mm1 < 10) {
        mm1 = '0' + mm1
      }
      if (dd1 < 10) {
        dd1 = '0' + dd1
      }
      return yy1 + '-' + mm1 + '-' + dd1
    },
    // 求自然月日期
    timeTransformation(date, num) {
      const d = new Date(date)
      let day = d.getDate()
      let month = d.getMonth()
      let year = d.getFullYear()
      year = year + parseInt((month + num) / 12)
      month = (month + num) % 12
      // 0-11 转变为 1-12
      month += 1
      console.log(year, month, day)
      const maxDayCount = new Date(year, month, 0).getDate()
      day > maxDayCount ? day = maxDayCount : ''

      month < 10 ? (month = '0' + month) : ''
      day < 10 ? (day = '0' + day) : ''
      return year + '-' + month + '-' + day
    },
    handleInvalid(row) {
      BecomeInvalid({ detail_id: row.id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '已作废'
          })
          this.getList()
          this.$emit('getDetail')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/ .el-form-item--mini.el-form-item{
  margin-bottom: 0;
}
/deep/ .el-date-editor .el-range-separator{
  width: 8%;
}
</style>
