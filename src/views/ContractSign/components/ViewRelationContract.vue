<template>
  <div>
    <!-- 关系弹窗 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogVisibleRelation"
      :append-to-body="true"
      title="关联合同列表"
      width="1000px;">
      <CommonTable
        :list="list"
        :field-conf="field_conf"
        :list-loading="listLoading"
        :total="total"
        style="padding-top: 10px"
        height="45vh" >
        <template slot="delete" slot-scope="slotProps">
          <i class="el-icon-delete addcolor cp" @click="handleDelete(slotProps.row)"></i>
        </template>

      </CommonTable>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRelation = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetMasterContractRelationlist, // 关联主合同列表
  DelMasterContractRelationByid // 删除关联主合同
} from '@/api/contractSign'

import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'Relation',
  components: {
    CommonTable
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
      list: [],
      total: 0,
      field_conf: {}
    }
  },
  created() {
    this.getinfo()
  },
  methods: {
    getinfo() {

    },
    // 打开对应关系
    open() {
      this.dialogVisibleRelation = true
      this.listLoading = true
      this.getList()
    },
    getList() {
      GetMasterContractRelationlist({
        contract_no: this.activeTableRow.contract_no
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.listLoading = false
          this.list = res.data.res_content.data_list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDelete(i) {
      this.$confirm('确定删除此关联合同？取消后，主合同的状态将恢复！', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DelMasterContractRelationByid({
          id: i.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.getList()
            this.$emit('handleFilter')
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    }

  }
}

</script>
