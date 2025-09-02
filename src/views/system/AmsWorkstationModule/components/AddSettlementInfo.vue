<template>
  <div class="fx-orderlist-wrapper">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="120px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="区域" prop="area_id">
            <el-select v-model="formdata.area_id" placeholder="请选择" clearable class="filter-item w100" filterable>
              <el-option
                v-for="item in areaLists"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工位名称" prop="workstation_name">
            <el-input v-model="formdata.workstation_name" placeholder="请输入" class="filter-item" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="描述" prop="description">
            <el-input v-model="formdata.description" placeholder="请输入" class="filter-item" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

  </div>

</template>

<script>
import {
  EexcuteDataSource
} from '@/api/system'
export default {
  data() {
    return {
      formdata: {
        area_id: '',
        workstation_name: '',
        description: ''
      },
      areaLists: [],
      rules: {
        area_id: [
          { required: true, message: '区域不能为空', trigger: ['blur', 'change'] }
        ],
        workstation_name: [
          { required: true, message: '工位名称不能为空', trigger: ['blur', 'change'] }
        ]
      }
    }
  },
  created() {
    // 初始化数据
    this.initData()
  },
  methods: {
    async initData(query) {
      // 初始化数据
      this.formdata = {
        area_id: '',
        workstation_name: '',
        description: ''
      }
      const res = await EexcuteDataSource({
        data_source_code: 'AmsWorkAreasModule',
        keyword_value: query || ''
      })

      if (+res.data.res_status_code === 0) {
        this.areaLists = res.data.res_content
      } else {
        this.$message.error(res.data.res_message)
      }
    },
    validateForm() {
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.$emit('validateForm', this.formdata)
        } else {
          return false
        }
      })
    }
  }
}
</script>

    <style>

    </style>
