<template>
  <!-- 预警内容 -->
  <div>
    <el-form
      ref="ruleForm"
      :model="formdata"
      :rules="rules"
      label-position="right"
      label-width="110px"
      size="medium"
      width="100%"
    >
      <el-row>
        <el-col v-if="formdata.warning_content" :span="24">
          <el-form-item label="预警内容" prop="warning_content">
            {{ formdata.warning_content }}
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.warning_content" :span="24">
          <el-form-item
            label="无数据是否预警"
            label-width="200"
            style="margin-bottom:10px"
          >
            <el-checkbox
              v-model="formdata.is_executewithnodata"
              :true-label="1"
              :false-label="0"
              @change="onChange"
            >是</el-checkbox
            >
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="预警责任人" prop="warning_user_id">
            <el-select
              v-trim
              v-model="formdata.warning_user_id"
              placeholder="请选择预警责任人"
              filterable
              multiple
              clearable
              class="w100"
              @change="onChange"
            >
              <el-option
                v-for="item in warning_user_list"
                :key="item.id"
                :label="item.user_name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="预警抄送人" prop="warning_user_cc_id">
            <el-select
              v-trim
              v-model="formdata.warning_user_cc_id"
              placeholder="请选择预警抄送人"
              filterable
              multiple
              clearable
              class="w100"
              @change="onChange"
            >
              <el-option
                v-for="item in warning_user_list"
                :key="item.id"
                :label="item.user_name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="预警方式" prop="warning_contact">
            <el-select
              v-model="formdata.warning_contact"
              placeholder="请选择预警方式"
              filterable
              clearable
              style="width:78%"
              @change="onChange"
            >
              <el-option
                v-for="item in baseInfo.warning_page_contact"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-checkbox v-model="formdata.is_excel" :true-label="1" :false-label="0" @change="onChange">发送附件</el-checkbox>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="检查频次" prop="execute_num">
            <el-input-number
              v-trim
              :min="0"
              :controls	="false"
              :precision="0"
              v-model="formdata.execute_num"
              placeholder="请输入检查频次"
              filterable
              clearable
              class="w100"
              @change="onChange"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="频次单位" prop="execute_unit">
            <el-select
              v-model="formdata.execute_unit"
              placeholder="请选择频次单位"
              filterable
              clearable
              class="w100"
              @change="onChange($event,'execute_unit')"
            >
              <el-option
                v-for="item in baseInfo.date_text_default_value_new"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="检查时间"
            prop="execute_time"
            style="margin-bottom:0"
          >
            <el-time-picker
              v-if="
                formdata.execute_unit == 'hour' ||
                  formdata.execute_unit == 'day'
              "
              v-model="formdata.execute_time"
              :picker-options="{
                selectableRange: '00:00:00 - 23:59:59'
              }"
              style="width:100%"
              format="HH:mm:ss"
              value-format="HH:mm:ss"
              placeholder="选择时间"
              clearable
              @change="onChange"
            />
            <el-date-picker
              v-if="
                formdata.execute_unit &&
                  formdata.execute_unit != 'hour' &&
                  formdata.execute_unit != 'day'
              "
              v-model="formdata.execute_time"
              style="width:100%"
              type="datetime"
              format="yyyy-MM-dd HH:mm:ss"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择时间"
              clearable
              @change="onChange"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { GetBaseData, GetUserList } from '@/api/common'
import { GetSingleWarningPageProcessingInfo } from '@/api/system'
import { parseTime } from '@/utils/index'
import { debounce } from 'lodash'

export default {
  name: 'WarningContent',
  props: {
    objData: {
      type: Object
    }
  },
  data() {
    return {
      formdata: {
        execute_num: null,
        execute_unit: '',
        execute_time: null,
        warning_contact: 'email',
        warning_user_list: [],
        warning_user_id: [],
        warning_user_cc_id: [],
        warning_user_cc_list: [],
        is_execute: 0,
        is_excel: 0
      },
      baseInfo: {},
      rules: {
        warning_content: [
          { required: true, message: '预警内容', trigger: 'change' }
        ],
        execute_num: [
          { required: true, message: '检查频次', trigger: 'change' }
        ],
        execute_unit: [
          { required: true, message: '频次单位', trigger: 'change' }
        ],
        execute_time: [
          {
            required: true,
            message: '请选择检查时间',
            trigger: 'change'
          }
        ],
        warning_user_id: [
          {
            required: true,
            message: '请选择预警责任人',
            trigger: 'change'
          }
        ],
        warning_contact: [
          {
            required: true,
            message: '请选择预警方式',
            trigger: 'change'
          }
        ]
      },
      warning_user_list: [],
      dateType: ''
    }
  },
  watch: {
    objData: {
      handler(val) {
        this.formdata = Object.assign(this.formdata, val)
        if (
          this.formdata.warning_user_id &&
          this.formdata.warning_user_list &&
          this.formdata.warning_user_list.length > 0
        ) {
          this.formdata.warning_user_id = this.formdata.warning_user_list.map(
            item => {
              return item.warning_user_id
            }
          )
        } else {
          this.formdata.warning_user_id = []
        }
        if (
          this.formdata.warning_user_cc_id &&
          this.formdata.warning_user_cc_list &&
          this.formdata.warning_user_cc_list.length > 0
        ) {
          this.formdata.warning_user_cc_id = this.formdata.warning_user_cc_list.map(
            item => {
              return item.warning_user_id
            }
          )
        } else {
          this.formdata.warning_user_cc_id = []
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
    this.initData()
  },
  methods: {
    parseTime,
    // 获取下拉框数据
    getInfo() {
      GetBaseData({
        codetypes: 'date_text_default_value_new,warning_page_contact'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
      GetUserList().then(response => {
        if (+response.data.res_status_code === 0) {
          this.warning_user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async remoteGetUser(query) {
      if (query !== '') {
        await this.getUserName(query)
      } else {
        this.warning_user_list = []
      }
    },
    getUserName: debounce(async function(query) {
      // 调用后台接口方法
      await GetUserList({ user_name: query, page_size: 999999, page_no: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.warning_user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    }, 700),
    handleSure() {
      return new Promise(resolve => {
        this.$refs['ruleForm'].validate(valid => {
          if (valid) {
            resolve()
          } else {
            return false
          }
        })
      })
    },
    handleReset() {
      this.$nextTick(() => {
        this.$set(this.formdata, 'is_excel', 0)
        this.$refs['ruleForm'].resetFields()
      })
    },
    initData(val) {
      const formdata = Object.assign({}, this.formdata)
      const arrList = this.warning_user_list.filter(item => {
        return formdata.warning_user_id.includes(item.id)
      })
      formdata.warning_user_list = arrList.map(ele => {
        return {
          warning_user_id: ele.id,
          warning_user_name: ele.user_name
        }
      })
      const arrList1 = this.warning_user_list.filter(item => {
        return formdata.warning_user_cc_id.includes(item.id)
      })
      formdata.warning_user_cc_list = arrList1.map(ele => {
        return {
          warning_user_id: ele.id,
          warning_user_name: ele.user_name
        }
      })
      // this.baseInfo.warning_page_period &&
      //   this.baseInfo.warning_page_period.forEach(element => {
      //     if (val == element.value) {
      //       formdata.execute_time = null
      //     }
      //   })
      this.formdata = Object.assign(this.formdata, formdata)
    },
    onChange(val, type) {
      if (type === 'execute_unit') {
        this.$nextTick(() => {
          this.$set(this.formdata, 'execute_time', null)
        })
      }
      // if (type) {
      //   this.dateType = val
      // }
      this.initData(val)
      this.$emit('getFormData', this.formdata)
      this.$forceUpdate()
    },
    getObjData(id) {
      GetSingleWarningPageProcessingInfo({ id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.formdata = Object.assign({}, response.data.res_content)
          this.formdata.warning_user_id = this.formdata.warning_user_list.map(
            item => {
              return item.warning_user_id
            }
          )
          this.formdata.warning_user_cc_id = this.formdata.warning_user_cc_list.map(
            item => {
              return item.warning_user_id
            }
          )
          this.$set(
            this.formdata,
            'execute_time',
            this.parseTime(new Date(this.formdata.execute_time))
          )
          this.$emit('getFormData', this.formdata)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.el-popper[x-placement^="top"].el-time-panel {
  width: 20% !important;
}
/deep/ .el-input-number .el-input__inner{
  text-align: left;
}
</style>
