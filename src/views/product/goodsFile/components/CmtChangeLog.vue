<template>
  <!-- SPU,产品系列，通用变更记录组件 -->
  <div class="container">
    <div class="table-wrapper">
      <div class="filter-container">
        <el-input
          v-model="listQuery.query.change_field_text"
          class="filter-item"
          style="width: 220px"
          placeholder="请输入字段"
        />
        <el-button
          type="primary"
          icon="el-icon-search"
          class="filter-item primary-btn hasIcon-btn"
          @click="getList"
        />
      </div>
      <CommonTable
        ref="commonTable"
        :total="total"
        :list="list"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        height="72vh"
        @refresh="getList"
      >
        <template slot-scope="slotProps" :slot="'apply_no'">
          <el-link
            type="primary"
            style="line-height:16px;vertical-align: baseline;"
            @click="toDetail(slotProps.row)"
          >
            {{ slotProps.row.apply_no }}
          </el-link>
        </template>
        <template slot-scope="slotProps" :slot="'before_value_text'">

          <span v-if="slotProps.row.change_field==='file_url'&&slotProps.row.before_value_text&&slotProps.row.business_type===0">
            <el-image
              :src="BASE_CDN_API+slotProps.row.before_value_text"
              fit="scale-down"
              style="width: 100px; height: 100px"/>
          </span>
          <span v-else>{{ slotProps.row.before_value_text }}</span>
        </template>
        <template slot-scope="slotProps" :slot="'current_value_text'">
          <span v-if="slotProps.row.change_field==='file_url'&&slotProps.row.current_value_text&&slotProps.row.business_type===0">
            <el-image
              :src="BASE_CDN_API+slotProps.row.current_value_text"
              style="width: 100px; height: 100px"/>
          </span>
          <span v-else>{{ slotProps.row.current_value_text }}</span>
        </template>
      </CommonTable>
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import { GetList } from '@/api/product'
export default {
  name: 'CmtCommonList',
  components: {
    CommonTable
  },
  props: {
    id: {
      type: [String, Number],
      default: ''
    },
    business_type_text: {
      type: [String],
      default: ''
    },
    business_type: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      tableKey: 0,
      listQuery: {
        query: { business_id: '', change_field_text: '' },
        docModel: 'ChangeApply',
        queryName: 'GetChangeApplyDetail'
      },
      listLoading: false,
      list: [],
      total: 0,
      fieldConf: {}
    }
  },
  created() {
    this.getList({}, 'init')
  },
  methods: {
    // 变更单详情
    toDetail(row) {
      this.$router.push({
        path: '/product/changeOrderDetail',
        query: {
          t: +new Date(),
          backUrl: 'spuList',
          backBusinessType: this.business_type,
          order_id: row.master_id,
          type: '2'
        }
      })
    },
    // 获取列表
    getList(data = {}, initType) {
      const { id } = this.$route.query
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.listQuery.query.business_type = parseInt(this.business_type)
      this.listQuery.query.business_id = id
      const listQuery = Object.assign(this.listQuery, {})
      GetList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          if (initType !== 'init') {
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count || 0
          }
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
    }
  }
}
</script>
