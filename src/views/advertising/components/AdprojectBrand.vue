<!--
 * @Descripttion: 广告项目品牌
 * @Author: etong
 * @Date: 2022-04-13 13:54:33
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-12 15:50:52
-->
<template>
  <div class="supplier">
    <div class="flex_between_center">
      <el-select
        v-model.trim="brandId"
        :disabled="disabled"
        :remote-method="getbrandList"
        class="flex_grow"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择品牌"
      >
        <el-option v-for="item in brandList" :key="item.id" :label="item.brand_name" :value="item.id"/>
      </el-select>
      <el-button :disabled="disabled" icon="el-icon-more" style="padding:7px 5px;" @click="handleOpen"/>
    </div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择品牌" width="80%">
      <div class="filter-container">
        <el-input
          v-trim
          v-model="listQuery.brand_code"
          placeholder="品牌编号"
          clearable
          filterable
          class="filter-item wth_200"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-trim
          v-model="listQuery.brand_name"
          placeholder="品牌名称"
          clearable
          filterable
          class="filter-item wth_200"
          @keyup.enter.native="handleFilter"
        />
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleFilter"
        >搜索</el-button
        >
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-plus"
          @click="handleEditBtn"
        >新增</el-button
        >
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :data="list"
        height="500px"
        border
        fit
        stripe
        highlight-current-row
        style="width:100%;"
        header-cell-class-name="headerstyle"
        @row-click="handleRowClick"
      >
        <el-table-column prop="brand_code" label="品牌编号"/>
        <el-table-column prop="brand_name" label="品牌名称"/>
        <el-table-column prop="create_user_name" label="创建人"/>
        <el-table-column prop="create_time" label="创建时间">
          <template slot-scope="scope">
            {{ parseTime(scope.row.create_time) }}
          </template>
        </el-table-column>
        <el-table-column prop="update_user_name" label="更新人"/>
        <el-table-column prop="update_time" label="更新时间">
          <template slot-scope="scope">
            {{ parseTime(scope.row.update_time) }}
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getbrandList()"
      />
    </el-dialog>
    <!-- 新增弹窗 -->
    <BrandAddition ref="BrandAddition" @brandHandle="handleFilter"/>
  </div>
</template>
<script>
import {
  getBrandinformationlist
} from '@/api/media'
import Pagination from '@/components/Pagination'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves'
import BrandAddition from '@/components/BrandAddition'
export default {
  name: 'AdprojectBrand',
  components: {
    Pagination,
    waves,
    BrandAddition
  },
  directives: {
    waves
  },
  props: {
    disabled: {
      type: Boolean,
      default: false // 是否禁用
    },
    brandIdProp: {
      type: [String, Number],
      default: ''
    },
    brandNameProp: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      total: 0,
      brandList: [],
      dialogVisible: false,
      listLoading: false,
      brandId: this.brandIdProp,
      brandName: this.brandNameProp,
      module: 'hr',
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1
      }
    }
  },
  watch: {
    brandId: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:brandIdProp', newVal)
        })
      }
    },
    brandName: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:brandNameProp', newVal)
        })
      }
    },
    brandIdProp: {
      handler(newVal, oldVal) {
        this.brandId = newVal
      },
      immediate: true
    },
    brandNameProp: {
      handler(newVal, oldVal) {
        this.brandName = newVal
        this.brandList = []
        this.getbrandList(newVal)
      },
      immediate: true
    }
  },
  mounted() {
  },
  methods: {
    parseTime,
    // 打开品牌列表的弹框
    handleOpen() {
      this.dialogVisible = true
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getbrandList()
    },
    // 新增
    handleEditBtn() {
      this.$refs.BrandAddition.openDialog()
    },
    // 广告项目列表
    getbrandList(query) {
      const listQuery = Object.assign({}, this.listQuery)
      let typeList = ''
      if (query) {
        listQuery.brand_name = query
        typeList = 'brandList'
      } else {
        this.brandList = []
        typeList = 'list'
      }
      getBrandinformationlist(listQuery).then(res => {
        if (+res.data.res_status_code === 0) {
          // 判断是否有品牌数据数据
          const status = this.brandIdProp && res.data.res_content.data_list.every(v => v.brand_code !== this.brandIdProp)
          if (status) {
            res.data.res_content.data_list.push({
              id: this.brandIdProp,
              brand_name: this.brandNameProp
            })
          }
          this[typeList] = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    handleRowClick(data) {
      this.dialogVisible = false
      this.brandId = data.id
      this.brandName = data.brand_name
      this.brandList = []
      this.brandList.push(data)
    }
  }
}
</script>

