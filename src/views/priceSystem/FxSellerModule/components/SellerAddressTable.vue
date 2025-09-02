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
        :list="formdata.detail_list"
        :total="0"
        :is-show-index="true"
        :list-loading="listLoading"
        :field-conf="fieldConf"
      >
        <template slot="action" slot-scope="slotProps">
          <div>
            <span v-if="isShowbtn" class="cursor btncolor mg_right_10" @click="handleEdit(slotProps.row)">
              编辑
            </span>
            <span v-if="isShowbtn" class="cursor btncolor" @click="handleDelete(slotProps.row)">
              删除
            </span>
          </div>
        </template>
      </CommonTable>
    </el-form>

    <!-- 添加/编辑地址弹框 -->
    <SellerAddressDialog
      ref="addressDialog"
      :area-cascader-select-options="areaCascaderSelectOptions"
      @submit="handleSubmit"
    />
  </div>
</template>

<script>
import { amountFormat, deepClone, parseTime, number_format, organizeRegions } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import SellerAddressDialog from './SellerAddressDialog'
import { GetRegionList } from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'

export default {
  name: 'SellerAddressTable',
  components: {
    CommonTable,
    SellerAddressDialog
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
        'delete_address_ids': [],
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
      areaCascaderSelectOptions: [],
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
      await GetRegionList({ parent_id: -1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.areaCascaderSelectOptions = organizeRegions(response.data.res_content)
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
          queryName: 'GetSellerAddressList',
          query: {
            id
          },
          page_no: 1,
          page_size: 999
        }
        const res = await this.GetPageList(params)
        if (res) {
          this.listLoading = false
          this.$set(this.formdata, 'detail_list', res)
          // 处理地址
          this.addressHandle()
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

    // 处理地址显示
    addressHandle() {
      this.formdata.detail_list.forEach(item => {
        const { province_id, city_id, county_id } = item
        const { provinceName, cityName, districtName } = this.getRegionNames(this.areaCascaderSelectOptions, province_id, city_id, county_id)
        this.$set(item, 'receiver_area', `${provinceName} / ${cityName} / ${districtName}`)
      })
    },

    // 获取省市区名称
    getRegionNames(regionList, provinceId, cityId, districtId) {
      let provinceName = ''
      let cityName = ''
      let districtName = ''

      // 找到省份
      const province = regionList.find(item => item.region_id === provinceId)
      if (province) {
        provinceName = province.region_name

        // 找到城市
        const city = province.children_list.find(item => item.region_id === cityId)
        if (city) {
          cityName = city.region_name

          // 找到区县
          const district = city.children_list.find(item => item.region_id === districtId)
          if (district) {
            districtName = district.region_name
          }
        }
      }

      return { provinceName, cityName, districtName }
    },

    // 添加地址
    handleAdd() {
      this.dialogType = 'add'
      this.editData = {}
      this.$refs.addressDialog.handleOpen('add')
    },

    // 编辑地址
    handleEdit(row) {
      this.dialogType = 'edit'
      this.editData = { ...row }
      this.$refs.addressDialog.handleOpen('edit', row)
    },

    // 删除地址
    handleDelete(row) {
      this.$confirm('确认删除该地址?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 如果id !==0 ,需要将id放入delete_address_ids
          if (row.id !== 0) {
            this.formdata.delete_address_ids.push(row.id)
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
        // 添加新地址
        data.id = 0
        data.line_no = this.formdata.detail_list.length + 1
        this.$set(this.formdata, 'detail_list', [...this.formdata.detail_list, data])
      } else {
        // 更新现有地址
        const index = this.formdata.detail_list.findIndex(item => item.id === this.editData.id)
        this.$set(this.formdata.detail_list, index, data)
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
        function_method: 'GetSellerAddressList'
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

