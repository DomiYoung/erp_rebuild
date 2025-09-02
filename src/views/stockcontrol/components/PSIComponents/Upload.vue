<template>
  <div class="color_home">
    <!--导入弹框 -->
    <el-dialog
      v-if="dialogUploadVisible"
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      title="导入"
      width="40%">
      <el-form ref="sendUpload" :rules="uploadrules" :model="listQuery" label-position="top" class="let_10">
        <el-form-item>
          <label slot="label">
            <span>一、请选择数据模板，并按照数据模板的格式准备要导入的数据。</span>
          </label>
          <el-form-item v-if="type !== 'sort'" prop="temp_id">
            <el-select
              v-model="listQuery.temp_id"
              clearable
              filterable
              placeholder="请选择导入模板"
              @change="handleTemplateChange">
              <el-option v-for="item in configList" :key="item.id" :label="item.file_name" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="listQuery.temp_id === 'fcst'" prop="startDate" class="middle">
            <el-date-picker
              v-model="listQuery.startDate"
              :clearable="false"
              :picker-options="pickerOptionsStart"
              type="week"
              class="filter-item width"
              format="yyyy 第 WW 周"
              placeholder="选择fcst开始周"
              @change="startWeekHandle" />
          </el-form-item>
          <el-form-item v-if="listQuery.temp_id === 'fcst'" prop="endDate">
            <el-date-picker
              v-model="listQuery.endDate"
              :clearable="false"
              :picker-options="pickerOptionsEnd"
              type="week"
              format="yyyy 第 WW 周"
              class="filter-item width"
              placeholder="选择fcst结束周"
              @change="endWeekHandle" />
          </el-form-item>
          <el-form-item v-if="listQuery.temp_id === 'fcstMouth'" prop="startMonth" class="middle">
            <el-date-picker
              v-trim
              v-model="listQuery.startMonth"
              type="month"
              placeholder="日期"
              value-format="yyyy-MM"
              class="filter-item"
              style="width: 200px;"/>
          </el-form-item>
          <el-form-item v-if="listQuery.temp_id === 'fcstMouth'" prop="endMonth">
            <el-date-picker
              v-trim
              v-model="listQuery.endMonth"
              type="month"
              placeholder="日期"
              value-format="yyyy-MM"
              class="filter-item"
              style="width: 200px;"/>
          </el-form-item>
        </el-form-item>
        <a v-if="exampleFile" :href="exampleFile" class="notice_color" target="view_window">
          点击下载模板</a>
        <span v-if="listQuery.temp_id === 'fcst' || listQuery.temp_id === 'fcstMouth'" class="notice_color" @click="getTemplateExport">点击下载模板</span>
        <div class="notice-wrapper">
          <div>注意事项：</div>
          <div>1、模板中的表头名称不能更改，表头行不能删除</div>
          <div>2、导入文件请勿超过20MB</div>
          <div>3、必须选择模板才可上传</div>
        </div>
        <el-form-item>
          <label slot="label">
            <span>二、请选择需要导入的文件</span>
          </label>
          <el-form-item prop="file_path">
            <UploadFile
              v-if="dialogUploadVisible"
              id="logo"
              :files="listQuery.file_path"
              :accepted-files="'.xlsx,.xls'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeFile" />
          </el-form-item>
        </el-form-item>
        <slot name="errorTable"></slot>
      </el-form>
      <div v-if="authorityRemark" slot="footer" class="dialog-footer">
        <el-button @click="closeHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
import { parseTime } from '@/utils/index'
import { GetGeneralUploadConfigList } from '@/api/toolBox/generalFileTemConf'
import { exportBlob } from '@/utils/index'
import {
  TemplateExport,
  TemplateMonthExport
} from '@/api/stockcontrol'
export default {
  components: { UploadFile },
  props: {
    remarkTitle: {
      type: String,
      default: ''
    },
    keyNo: {
      type: String,
      default: ''
    },
    goodsNo: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogUploadVisible: false,
      authorityRemark: true,
      remark: '',
      remarkLoading: false,
      okLoading: false,
      listQuery: { temp_id: '', startDate: '', endDate: '', file_path: '', startMonth: '', endMonth: '' },
      uploadrules: {
        temp_id:
          { required: true, message: '请选择导入模板', trigger: 'change' },
        file_path:
          { required: true, message: '请选择导入文件', trigger: 'change' },
        startDate:
          { required: true, message: '请选择fcst开始周', trigger: 'change' },
        endDate:
          { required: true, message: '请选择fcst结束周', trigger: 'change' },
        startMonth:
          { required: true, message: '请选择fcst开始月', trigger: 'change' },
        endMonth:
          { required: true, message: '请选择fcst结束月', trigger: 'change' }

      },
      exampleFile: null,
      pickerOptionsStart: {
        disabledDate: time => {
          const thisWeek = this.$moment().startOf('isoWeek')
          const selectedDate = this.$moment(time)
          return selectedDate.isBefore(thisWeek, 'week')
        },
        'firstDayOfWeek': 1
      },
      pickerOptionsEnd: {
        disabledDate: time => {
          const startDate = this.listQuery.startDate ? this.$moment(this.listQuery.startDate).startOf('day') : null
          const selectedDate = this.$moment(time).startOf('day')
          return startDate && selectedDate.isBefore(startDate)
        },
        'firstDayOfWeek': 1
      }
    }
  },
  watch: {
    dialogUploadVisible() {
      this.listQuery.file_path = ''
    }
  },
  methods: {
    exportBlob,
    // 备注弹框
    openHandle() {
      if (this.type === 'sort') {
        this.exampleFile = 'https://cdn.upyun.mallimg.shjinjia.com.cn/erpapi/Uploads/Templates/PSI需求计划商品LT导入.xlsx'
      }
      GetGeneralUploadConfigList({ page_size: 9999, page_no: 1, temp_code: 'PSI_import' }).then(res => {
        if (res.data.res_status_code === '0') {
          const obj = [
          //   {
          //   file_template_path: null,
          //   file_name: 'PSI(需求计划)商品-FCST导入',
          //   id: 'fcst'
          // },
            {
              file_template_path: null,
              file_name: 'PSI(月)-FCST导入',
              id: 'fcstMouth'
            }]
          this.configList = [...res.data.res_content.data_list, ...obj]
          // 获取编辑详情
          this.dialogUploadVisible = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 保存处理
    handleSubmit() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.$emit('submit', this.listQuery)
        }
      })
    },
    closeHandle() {
      this.dialogUploadVisible = false
    },
    changeFile(i) {
      this.listQuery.file_path = i
    },
    handleTemplateChange(val) {
      this.listQuery.startDate = ''
      this.listQuery.endDate = ''
      if (!val) return (this.exampleFile = '')
      const record = this.configList.filter(item => item.id === val)
      this.exampleFile = record[0].file_template_path
    },
    // 获取fcst下载模板
    getTemplateExport() {
      if (this.listQuery.temp_id === 'fcst') {
        if (!this.listQuery.startDate || !this.listQuery.endDate) {
          return
        }
        const params = {
          startDate: parseTime(this.listQuery.startDate, '{y}-{m}-{d}'),
          endDate: parseTime(this.listQuery.endDate, '{y}-{m}-{d}')
        }
        TemplateExport(params).then(res => {
          this.exportBlob(res)
        })
      }
      if (this.listQuery.temp_id === 'fcstMouth') {
        if (!this.listQuery.startMonth || !this.listQuery.endMonth) {
          return
        }
        const params = {
          startMonth: this.listQuery.startMonth,
          endMonth: this.listQuery.endMonth
        }
        TemplateMonthExport(params).then(res => {
          this.exportBlob(res)
        })
      }
    },
    // 历史周销时间起
    startWeekHandle() {
      this.listQuery.startDate = this.changHandle(this.listQuery.startDate)
    },
    // 历史周销时间止
    endWeekHandle() {
      this.listQuery.endDate = this.changHandle(this.listQuery.endDate)
    },
    // 改变了日期显示形式，周一放在第一列，导致默认选中日期变为了周二 做出的修复
    changHandle(date) {
      // 获取星期几，0 表示星期日，1 表示星期一，以此类推
      const dayOfWeek = date.getDay()
      // 计算与星期一相差的天数
      const diffDays = dayOfWeek === 0 ? 6 : dayOfWeek - 1
      // 计算选择的日期所在的星期一的日期
      const mondayDate = new Date(date.getTime() - diffDays * 24 * 60 * 60 * 1000)
      return mondayDate
    }
  }
}
</script>

<style lang="scss" scoped>
.width {
  width: 180px;
}

.title {
  font-size: 16px;
  font-weight: 700;
}

.notice-wrapper {
  color: #959595;
  margin: 10px 0px;
}

.let_10 {
  margin-left: 10px;
}

.notice_color {
  color: #85a7f0;
  cursor: pointer;
}
.middle {
  margin: 0px 5px;
}
/deep/.el-form-item__content {
    line-height: 40px;
    position: relative;
    font-size: 14px;
    display: flex;
    margin-bottom: -10px;
}
</style>
