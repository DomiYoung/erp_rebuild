<template>
  <div>
    <!-- 关系弹窗 -->
    <el-dialog
      :title="activeTableRow.template_type_name"
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleRelation"
      :append-to-body="true"
      width="1000px;">
      <el-button type="primary" @click="handleAddRelation" > 新增关系</el-button>
      <el-form ref="ruleForm" :model="form" label-position="top" label-width="100px">
        <el-table
          v-loading="listLoading"
          ref="multipleTable"
          :key="0"
          :data="form.list"
          :height="300"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle">
          <el-table-column label="合同字段" prop="contract_field" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.contract_field }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="show_field" label="展示字段" align="left">
            <template slot-scope="scope">
              <el-form-item
                :prop="'list.'+scope.$index+'.show_field'"
                :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                :show-message="false"
                :label-width="'0'"
                class="mg_bom_0">
                <el-input v-model="scope.row.show_field" type="text" />
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column prop="sort" label="排序值" align="left">
            <template slot-scope="scope">
              <el-form-item
                :prop="'list.'+scope.$index+'.sort'"
                :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                :show-message="false"
                :label-width="'0'"
                class="mg_bom_0">
                <el-input-number
                  :controls="false"
                  v-model="scope.row.sort"
                  controls-position="left"
                  class="text-left" />
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column prop="field_type" label="字段类型" align="left">
            <template slot-scope="scope">
              <el-form-item
                :prop="'list.'+scope.$index+'.field_type'"
                :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                :show-message="false"
                :label-width="'0'"
                class="mg_bom_0">
                <el-select v-model="scope.row.field_type" placeholder="字段类型" clearable>
                  <el-option v-for="item in field_type_list" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column prop="field_key" label="业务字段" align="left">
            <template slot-scope="scope">
              <el-form-item
                :prop="'list.'+scope.$index+'.field_key'"
                :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]"
                :show-message="false"
                :label-width="'0'"
                class="mg_bom_0">
                <el-input v-model="scope.row.field_key" type="text" />
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column prop="datasource" label="数据源" align="left">
            <template slot-scope="scope">
              <el-button
                v-if="scope.row.field_type == 'select'"
                v-trim v-model="scope.row.datasource"
                size="mini"
                style="width:100%"
                @click="openDataSource($event, scope.row, scope.$index)">{{
                  !scope.row.data_name
                    ? "选择数据源"
                    : scope.row.data_name
                }}</el-button>
            </template>
          </el-table-column>
          <el-table-column prop="default_value" label="默认值" align="left">
            <template slot-scope="scope">
              <el-form-item
                :prop="'list.'+scope.$index+'.default_value'"
                :show-message="false"
                :label-width="'0'"
                class="mg_bom_0">
                <el-input v-model="scope.row.default_value" type="text" />
              </el-form-item>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRelation = false;close()">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 数据源弹窗 -->
    <DataSourceConfiguration ref="DataSourceConfiguration" @getDataSource="getDataSource" />
  </div>
</template>

<script>
import {
  SaveTemplateRelation, // 保存数据
  GetTemplateRelationList // 获取详情列表
} from '@/api/contractSign'
import {
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import DataSourceConfiguration from '@/views/system/components/DataSourceConfiguration'
export default {
  name: 'Relation',
  components: {
    DataSourceConfiguration
  },
  directives: {
    waves
  },
  props: {
    activeTableRow: {
      type: Object,
      required: true
    } // 编辑回传数据

  },
  data() {
    return {
      dialogVisibleRelation: false,
      listLoading: false,
      form: {},
      field_type_list: []
    }
  },
  created() {
    this.getinfo()
  },
  methods: {
    getinfo() {
      GetBaseData({
        codetypes: 'esign_template_relation_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.field_type_list = response.data.res_content.esign_template_relation_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开对应关系
    open() {
      this.dialogVisibleRelation = true
      this.listLoading = true
      GetTemplateRelationList({
        template_id: this.activeTableRow.id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.listLoading = false
          res.data.res_content.forEach((element, index) => {
            if (!element.sort) element.sort = (index + 1) * 10
            if (!element.field_type) element.field_type = 'text'
          })
          this.form.list = res.data.res_content
          this.$nextTick(() => {
            this.$refs['ruleForm'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleSave() {
      this.$nextTick(() => {
        this.$refs['ruleForm'].validate((valid) => {
          if (!valid) return
          SaveTemplateRelation({
            template_id: this.activeTableRow.id,
            templateRelationList: this.form.list
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogVisibleRelation = false
              this.close()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
      })
    },
    getDataSource(item) {
      this.form.list.forEach((ele, index) => {
        if (index === this.index) {
          ele.data_name = item.data_name
          ele.datasource = item.data_source_code
          this.$set(this.form.list, index, ele)
        }
      })
    },
    handleAddRelation() {
      const form = JSON.parse(JSON.stringify(this.form))
      form.list.push({ contract_field: '合同新增字段',
        sort: (form.list.length + 1) * 10,
        field_type: 'text'
      })
      this.form = form
    },
    async openDataSource(e, row, index) {
      this.index = index
      this.$refs.DataSourceConfiguration.handleOpenDialog()
    },
    close() {
      this.$emit('closeEmit')
    }
  }
}

</script>
<style scoped>
  .mg_bom_0 {
    margin-bottom: 0px;
  }

</style>
