<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/erp/commonList/Jd/JdReplenish"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 操作 -->
      <template slot="formTopCenterBtnSlots">
        <el-dropdown trigger="click" style="" placement="bottom-start">
          <span class="el-dropdown-link">
            操作
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item
              v-if="formdata.status === 0 && formdata.is_jd_confirm === 0"
              icon="el-icon-delete"
              @click.native="handleCancel()"
            >取消</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </template>
      <template slot="tableItemsSlots">
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          label-width="0px"
        >
          <el-tabs v-model="activeTab" @tab-click="handleClick">
            <el-tab-pane v-for="(tab) in tabs" :key="tab.queryName" :name="tab.queryName" :label="tab.title">
              <CommonTable
                v-if="fieldConfObj[activeTab]"
                ref="table"
                :height="400"
                :list="listObj[activeTab] || []"
                :total="0"
                :list-loading="listLoading"
                :field-conf="fieldConfObj[activeTab]"
                @refresh="getList"
              >
                <template slot="remark" slot-scope="scope">
                  <el-input
                    v-if="flagType !== 3"
                    v-model="scope.row.remark"
                    size="mini"
                    placeholder="请输入"
                  />
                  <span v-else>{{ scope.row.remark }}</span>
                </template>
              </CommonTable>
            </el-tab-pane>
          </el-tabs>

        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import { number_format, deepClone } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetUserListField } from '@/api/erpCommon'
import { CancelReplenishOrder } from '@/api/predictRreplenishment'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        detail_list: [],
        status: 0 // 状态
      },
      module: 'erp',
      docModel: 'JdReplenish',
      flagType: +this.$route.query.type,
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      listObj: {},
      fieldConfObj: {
        GetJdReplenishJdDetail: {},
        GetJdReplenishJjDetail: {},
        GetJdReplenishStockDetail: {}
      }, // 字段配置
      tabs: [
        {
          title: '京东商品',
          queryName: 'GetJdReplenishJdDetail'
        },
        {
          title: '缙嘉商品',
          queryName: 'GetJdReplenishJjDetail'
        },
        {
          title: '库存信息',
          queryName: 'GetJdReplenishStockDetail'
        }
      ],
      activeTab: 'GetJdReplenishJdDetail',
      oldRecordList: [] // 用于记录旧数据
    }
  },
  created() {
    if (+this.flagType > 1) {
      this.getList()
      this.getFieldList(this.activeTab)
    }
  },
  methods: {
    parseFloat,
    number_format,
    deepClone,

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      // 如果存在，就不要掉接口了
      if (this.listObj[this.activeTab] && this.listObj[this.activeTab].length > 0) {
        return
      }
      // 获取品牌数据
      const params = {
        module: 'erp',
        docModel: 'JdReplenish',
        queryName: this.activeTab,
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        this.$set(this.listObj, this.activeTab, deepClone(res || []))
        // 缙嘉商品的数据存储在旧数据里面
        if (this.activeTab === 'GetJdReplenishJjDetail') {
          this.oldRecordList = deepClone(res || [])
        }
      }
    },

    /**
     * @description:  获取表头
     */
    getFieldList(function_method) {
      // 如果存在，就不要掉接口了
      if (this.fieldConfObj[function_method] && Object.keys(this.fieldConfObj[function_method]).length > 0) {
        return
      }
      GetUserListField({
        function_method
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$set(this.fieldConfObj, function_method, response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleClick(tab, event) {
      this.getFieldList(this.activeTab)
      this.getList()
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },
    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // 将this.listObj['GetJdReplenishJjDetail']和this.oldRecordList进行对比，找出remark发生变化的记录
            if (!this.listObj['GetJdReplenishJjDetail'] || !this.oldRecordList) {
              return resolve({
                type: 'table',
                valid,
                tableData: []
              })
            }
            this.listObj['GetJdReplenishJjDetail'] = this.listObj['GetJdReplenishJjDetail'].map(item => {
              const oldItem = this.oldRecordList.find(old => old.id === item.id)
              if (oldItem && oldItem.remark !== item.remark) {
                item.isChanged = true // 标记为已修改
              } else {
                item.isChanged = false // 未修改
              }
              return item
            })
            // 过滤出已修改的记录
            const filterList = this.listObj['GetJdReplenishJjDetail'].filter(item => item.isChanged)
            resolve({
              type: 'table',
              valid,
              tableData: filterList || []
            })
          } else {
            reject({
              valid: false,
              message: '明细校验不通过'
            })
          }
        })
      })
    },
    // 作废
    handleCancel() {
      // 二次确认
      this.$confirm('确认取消?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancelReplenishOrder({ id: this.$route.query.id }).then((res) => {
            if (res.data.res_status_code === '0') {
              this.$message.success(res.data.res_message)
              const formInstance = this.$refs['commonPage']
              formInstance.handleOpenDetail({ id: this.formdata.id })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    }

  }
}
</script>
<style lang="scss" scoped>
  .el-table {
    width: 100%;
    margin-top: 15px;
  }
  /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
  </style>
