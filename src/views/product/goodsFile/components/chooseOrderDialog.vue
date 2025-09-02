<template>
  <!-- 原单详情选择变更单草稿弹框 -->
  <div>
    <el-dialog
      :visible.sync="isDialogShow"
      :title="`存在${total||' '}个草稿状态下的变更申请，请及时处理！` "
      width="50%"
      append-to-body
    >
      <el-table v-loading="listLoading" :data="list" border fit highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle" >
        <el-table-column
          type="index"
          width="50"/>
        <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="center"/>
        <el-table-column label="变更类型" sortable="custom" prop="change_type_text" align="center"/>
        <el-table-column label="批注" sortable="custom" prop="comment" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.comment }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="icon-area">
          <template slot-scope="scope">
            <div>
              <el-tooltip effect="dark" content="查看" placement="left-end">
                <svg-icon
                  icon-class="look"
                  class-name="detailed icon-area"
                  class="eye-svg"
                  @click.native="toOrder(scope.row, 'detail')"
                />
              </el-tooltip>
              <el-tooltip effect="dark" content="编辑" placement="left-end">
                <i v-if="scope.row.change_type===1" class="el-icon-edit-outline icon-area" aria-disabled="true" @click="openCnDialog('edit',scope.row)"></i>
              </el-tooltip>
              <el-tooltip effect="dark" content="删除" placement="left-end">
                <i class="el-icon-delete icon-area" @click="openCnDialog('cancel',scope.row)"></i>
              </el-tooltip>

            </div>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-dialog>
    <!-- 作废变更单 -->
    <el-dialog
      :visible.sync="cnDialogVisible"
      title="提示"
      width="30%"
      append-to-body
    >
      <span>
        <i class="el-icon-warning warn-icon"></i>
        <span
        >确定是否作废此变更草稿！作废后将不再发起变更审批！</span
        >
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cnDialogVisible = false">取 消</el-button>
        <el-button
          :loading="btnLoading"
          type="primary"
          @click="delOrder"
        >确 定</el-button
        >
      </span>
    </el-dialog>
    <!-- 多个变更单草稿提示 -->
    <el-dialog
      :visible.sync="tipsDialogVisible"
      title="提示"
      width="30%"
      append-to-body
    >
      <div class="normal-margin" >
        <i class="el-icon-warning warn-icon"></i>
        <span>
          现存在{{ total }}个草稿！
          请先作废其中{{ total-1 }}个草稿，再进行编辑！</span>
      </div>

    </el-dialog>

  </div>
</template>
<script>
import { Nullify } from '@/api/goodsFile/detail.js'
import { mapGetters } from 'vuex'
import { GetList } from '@/api/product'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ProductRangeDetail',
  components: { Pagination },
  props: {
    // 业务id
    id: {
      type: [String, Number],
      default: null
    },
    // 业务类型
    type: {
      type: [Number],
      default: null
    }
  },
  data() {
    return {
      isDialogShow: false,
      btnLoading: false,
      cnDialogVisible: false,
      btnOperationType: '',
      tipsDialogVisible: false,
      listLoading: false,
      list: [],
      currentRow: {},
      total: 0,
      listQuery: {
        query: { BusinessId: '', BusinessType: '', UserId: '' },
        docModel: 'ChangeApply',
        queryName: 'GetCurrentUserDraftChangeApply'
      }
    }
  },
  computed: {
    ...mapGetters(['userinfo'])
  },
  methods: {
    initDialog() {
      this.isDialogShow = true
      this.getList()
    },
    // 创建时间格式化
    parseTime(row, column) {
      if (column.property === 'create_time') return parseTime(row.create_time)
    },
    // 获取列表
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.listQuery.query.BusinessId = Number(this.id)
      this.listQuery.query.BusinessType = this.type
      this.listQuery.query.UserId = this.userinfo.id
      const listQuery = Object.assign(this.listQuery, {})
      GetList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count || 0
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 删除变更单
    delOrder() {
      const params = {
        Id: +this.currentRow.id
      }
      this.btnLoading = true
      Nullify({
        ...params
      })
        .then(response => {
          this.btnLoading = false
          if (response.data.res_status_code === '0') {
            this.cnDialogVisible = false
            if (this.total === 1) {
              this.$message.success('作废成功')
              this.isDialogShow = false
            } else {
              this.getList()
            }
          } else {
            this.$message.error(response.data.res_message)
          }
        })
    },

    // 打开作废、编辑dialog
    openCnDialog(type, row) {
      this.currentRow = row
      if (type === 'cancel') {
        this.cnDialogVisible = true
      } else {
        this.toEdit(row)
      }
    },
    // 编辑需判断草稿变更单数量
    toEdit(row) {
      if (this.total > 1) {
        this.tipsDialogVisible = true
      } else {
        this.toOrder(row, 'edit')
      }
    },
    toOrder(row, type) {
      this.isDialogShow = false
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/product/changeOrderDetail',
        query: {
          t: +new Date(),
          order_id: row.id,
          type: '2',
          fromType: type,
          routerPermissionName: this.$route.name
        }
      })
    }
  }

}
</script>
<style lang="scss" scoped>
.icon-area  {
font-size: 18px
}
.normal-margin{
    margin-bottom: 20px;
}
</style>
