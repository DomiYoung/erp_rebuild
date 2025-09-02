<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-03-16 15:53:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-24 17:38:14
-->
<template>
  <div>
    <CommonTable
      :list="list"
      :height="'60vh'"
      :total="total"
      :list-loading="listLoading"
      :field-conf-method="'HrOrganList'"
      :offset-y="160"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    />
    <Contextmenu ref="menu" :offset-y="160">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEditDetail()">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <AddRedOrganization ref="AddRedOrganization" :operate-type="1" :celebrity_id="celebrity_id" :detail_id="activeTableRow.id" @refreshList="getList" />
  </div>
</template>
<script>
import { GetHrOrganList } from '@/api/media'
import CommonTable from '@/components/CommonTable'
import AddRedOrganization from './AddRedOrganization'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'RedOrganizationList',
  components: {
    CommonTable,
    AddRedOrganization,
    Contextmenu
  },
  props: {
    celebrity_id: {
      type: [String, Number],
      default: null
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        hr_ids: this.celebrity_id
      },
      activeTableRow: {}
    }
  },
  watch: {
    celebrity_id: {
      handler: function(newVal, oldVal) {
        newVal && this.getList()
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    getList(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      const query = Object.assign(this.listQuery, tableListQuery)
      this.listLoading = true
      GetHrOrganList({
        ...query
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.listLoading = false
      })
    },
    handleEditDetail() {
      this.$refs.AddRedOrganization && this.$refs.AddRedOrganization.handleDiaOpen()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

