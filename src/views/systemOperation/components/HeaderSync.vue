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
            v-trim
            v-model="listQuery.function_method"
            placeholder="请输入方法名/表头名称"
            clearable
            filterable
            style="width: 500px;"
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
              v-trim
              ref="tree1"
              v-model="formdata"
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
import { GetTitleByFunctionMethod } from '@/api/systemOperation'
export default {
  name: 'HeaderSync',
  components: { AdvancedSearch },
  data() {
    return {
      listQuery: {
        function_method:
          'ERPAssistant.Api.Controllers.OakGoodsController.GetBrand'
      }, // 搜索条件
      devList: [],
      proList: [],
      devLoading: false,
      defaultProps: {
        children: 'detail_list',
        label(data, node) {
          const name = data.function_name ? data.function_name : ''
          const method = data.function_method ? data.function_method : ''
          return name + '(' + method + ')'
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
      GetTitleByFunctionMethod(listQuery).then(response => {
        this.devLoading = false
        if (response.data.res_status_code == 0) {
          this.devList = response.data.res_content.dev_list_field_conf
          this.proList = response.data.res_content.pro_list_field_conf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCheckChange(data, checked, indeterminate) {
      const arr1 = this.$refs.tree1.getCheckedNodes()
      const arr2 = this.$refs.tree1.getCheckedKeys()
      const arr3 = this.$refs.tree1.getHalfCheckedNodes()
      const arr4 = this.$refs.tree1.getHalfCheckedKeys()

      let obj = {}
      const list = []
      if (arr3.length > 0) {
        arr3.forEach(item => {
          this.$set(obj, 'function_method', item.function_method)
          this.$set(obj, 'function_name', item.function_name)
          this.$set(obj, 'id', item.id)
          // this.$set(obj,'masterid',0)
          item.detail_list.forEach(value => {
            arr1.forEach(v1 => {
              if (v1.masterid == item.id && v1.id == value.id) {
                list.push(value)
              }
              this.$set(obj, 'detail_list', list)
            })
          })
        })
      } else {
        if (arr1.length > 0) {
          arr1.forEach(item => {
            if (item.masterid == 0 && item.id) {
              obj = Object.assign({}, item)
            }
          })
        } else {
          this.formdata = []
        }
      }
      const idx = this.formdata.findIndex(i => i.id == obj.id)
      idx < 0 ? this.formdata.push(obj) : this.formdata.splice(idx, 1, obj)
      this.formdata = this.formdata.filter(v => v.id)
      this.formdata.forEach(item => {
        item.detail_list = item.detail_list.filter(ele => ele.masterid == item.id)
      })
      this.$emit('getList', this.formdata)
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
