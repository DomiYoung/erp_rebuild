<template>
  <div>
    <div class="filter-container" style="margin-top:10px">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-input
            v-trim v-model="listQuery.data_source_code"
            placeholder="请输入数据源code"
            clearable
            filterable
            style="width:200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" style="margin-left:10px">
          <el-button
            type="primary"
            icon="el-icon-search"
            class="filter-item"
            @click="handleFilter"
          />
        </div>
        <div slot="searchList" class="searchList">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <div class="menu-container">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card>
            <div slot="header" class="clearfix">
              <span>开发库</span>
            </div>
            <el-tree
              v-loading="devLoading"
              ref="tree1"
              v-trim v-model="formdata"
              :data="devList"
              :props="defaultProps"
              show-checkbox
              default-expand-all
              node-key="id"
              highlight-current
              @check-change="handleCheckChange"
            />
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card>
            <div slot="header" class="clearfix">
              <span>生产库</span>
            </div>
            <el-tree
              v-loading="devLoading"
              ref="tree2"
              :data="proList"
              :props="defaultProps"
              default-expand-all
              node-key="id"
            />
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetToolDataSource } from '@/api/systemOperation'
export default {
  name: 'DataSourceSync',
  components: { AdvancedSearch },
  data() {
    return {
      listQuery: {
        data_source_code: 'GetWarehouseList'
      }, // 搜索条件
      devList: [],
      proList: [],
      devLoading: false,
      defaultProps: {
        children: 'detail_list',
        label(data, node) {
          const name = data.data_name ? data.data_name : ''
          const code = data.data_source_code ? data.data_source_code : ''
          return name + '(' + code + ')'
        }
      },
      formdata: []
    }
  },
  created() {
    this.getList()
  },
  methods: {
    handleFilter() {
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getList() {
      this.devLoading = true
      this.formdata = []
      const listQuery = Object.assign({}, this.listQuery)
      GetToolDataSource(listQuery).then(response => {
        this.devLoading = false
        if (+response.data.res_status_code === 0) {
          this.devList = response.data.res_content.searchtool_dev
          this.proList = response.data.res_content.searchtool_pro
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCheckChange(data, checked, indeterminate) {
      if (checked) {
        this.formdata.push(data)
      } else {
        this.formdata = this.formdata.filter(item => item.id != data.id)
      }
      this.formdata = this.unique(this.formdata)
      this.$emit('getList', this.formdata)
    },
    unique(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.id) && res.set(arr.id, 1))
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/ .menu-container .el-card__body {
  height: 65vh;
  overflow: hidden;
  // overflow-y: auto;
}
.el-tree{
  height: 100%;
  overflow: hidden;
  overflow-y: auto;
}
</style>
