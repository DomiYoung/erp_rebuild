<template>
  <div>
    <el-row v-if="isShowbtn" class="mg_bom_10">
      <el-col :span="14">
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="handleAdd"
        >添加</el-button>
      </el-col>
    </el-row>
    <el-form
      ref="tableSlots"
      :model="formdata"
      :show-message="false"
      label-width="0px"
    >
      <CommonTable
        ref="table"
        :min-height="100"
        :is-show-index="true"
        :list="formdata.detail_list"
        :total="0"
        :list-loading="listLoading"
        :field-conf="fieldConf"
      >
        <template slot="contacts_sex" slot-scope="slotProps">
          {{ slotProps.row.contacts_sex && baseInfo.sex[slotProps.row.contacts_sex].name || '-' }}
        </template>
        <template slot="action" slot-scope="slotProps">
          <div>
            <span v-if="isShowbtn" class="cursor btncolor mg_right_10" @click="handleEdit(slotProps.row,slotProps.index)">
              编辑
            </span>
            <span v-if="isShowbtn" class="cursor btncolor" @click="handleDelete(slotProps.row)">
              删除
            </span>
          </div>
        </template>
      </CommonTable>
    </el-form>

    <!-- 联系人弹框 -->
    <SellerContactDialog
      ref="contactDialog"
      @submit="handleSubmit"
    />
  </div>
</template>

<script>
import { amountFormat, deepClone, parseTime, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import SellerContactDialog from './SellerContactDialog.vue'
import { GetBaseDataInt } from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'

export default {
  name: 'SellerContactTable',
  components: {
    CommonTable,
    SellerContactDialog
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
    operationType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      formdata: {
        'detail_list': [],
        'delete_contacts_ids': [],
        'status': '',
        'delete_ids': ''
      },
      module: 'sales',
      docModel: 'SalesCanSellerGood',
      flagType: +this.$route.query.type, // 1:新增 2:编辑 3:查看 4:复制
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      dialogType: 'add',
      editData: {},
      index: null,
      fieldConf: {}
    }
  },
  computed: {
    // 页面地址
    isShowbtn() {
      return this.flagType !== 3 || this.operationType === 'edit'
    }
  },
  watch: {
    isShowbtn: {
      handler(newVal) {
        if (this.fieldConf.field_list) {
          this.updateActionColumn()
        }
      }
    }
  },
  created() {
    this.getInfo()
    this.getFieldList()
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,
    // 获取基础数据
    async getInfo() {
      await GetBaseDataInt({
        codetypes:
          'sex'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList(id) {
      this.listLoading = true
      try {
        const params = {
          module: 'erp',
          docModel: 'FxSellerModule',
          queryName: 'GetSellerContactsList',
          query: {
            id
          },
          page_no: 1,
          page_size: 999
        }
        const res = await this.GetPageList(params)
        if (res) {
          this.$set(this.formdata, 'detail_list', res)
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: error.message || '获取列表失败'
        })
      } finally {
        this.listLoading = false
      }
    },

    // 添加联系人
    handleAdd() {
      this.dialogType = 'add'
      this.$refs.contactDialog.handleOpen('add')
    },

    // 编辑联系人
    handleEdit(row, index) {
      this.dialogType = 'edit'
      this.index = index
      this.$refs.contactDialog.handleOpen('edit', row)
    },

    // 删除联系人
    handleDelete(row) {
      this.$confirm('确认删除该联系人?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 如果id !==0 ,需要将id放入delete_contacts_ids
          if (row.id !== 0) {
            this.formdata.delete_contacts_ids.push(row.id)
          }
          const list = this.formdata.detail_list.filter(item => item.id !== row.id)
          this.$set(this.formdata, 'detail_list', list)
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },

    // 提交表单
    handleSubmit(data) {
      if (this.dialogType === 'add') {
        // 添加新联系人
        data.id = 0
        data.line_no = this.formdata.detail_list.length + 1
        this.$set(this.formdata, 'detail_list', [...this.formdata.detail_list, data])
      } else {
        // 更新现有联系人 index
        this.$set(this.formdata.detail_list, this.index, {
          ...this.formdata.detail_list[this.index],
          ...data
        })
      }
      this.$message({
        type: 'success',
        message: this.dialogType === 'add' ? '添加成功!' : '更新成功!'
      })
    },
    clearTable() {
      this.$set(this.formdata, 'detail_list', [])
    },
    // 更新操作列显示
    updateActionColumn() {
      const actionColumn = {
        'id': 0,
        'base_master_id': 0,
        'base_detail_id': 27566,
        'user_id': 0,
        'field_width': 100,
        'is_show': 1,
        'field_sort': 60,
        'update_time': '0001-01-01T00:00:00',
        'field_code': 'action',
        'field_name': '操作',
        'can_visible': 1,
        'text_align': 'left',
        'freeze_type': 'right',
        'field_type': 'string',
        'show_tooltip': 0,
        'is_slot': 1,
        'user_visible': 0,
        'is_sort': 1,
        'is_sum': 0,
        'memo': null,
        'field_input_type': null,
        'field_value_type': null,
        'field_data_value': null,
        'data_source_name': null
      }

      // 先移除已存在的action列
      this.fieldConf.field_list = this.fieldConf.field_list.filter(item => item.field_code !== 'action')

      // 根据isShowbtn决定是否添加action列
      if (this.isShowbtn) {
        this.fieldConf.field_list.push(actionColumn)
      }
    },

    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetSellerContactsList'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.fieldConf = response.data.res_content
          this.updateActionColumn()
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

<style lang='scss' scoped>
.mg_right_10 {
  margin-right: 10px;
}
.cursor {
  cursor: pointer;
}
.icon-area {
  margin-right: 5px;
}
</style>

