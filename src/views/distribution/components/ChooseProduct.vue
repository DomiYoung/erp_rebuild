<template>
  <div>
    <el-dialog v-if="visible" :visible.sync="visible" title="选择商品" width="1000" append-to-body>
      <div class="filter-container chooseMain">
        <el-select v-trim v-model="listQuery.warehouse_name" filterable placeholder="仓库" style="width: 200px;vertical-align: top" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
          <el-option v-for="item in wareHouseList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.brand_name" clearable filterable placeholder="请选择品牌" style="width: 200px;vertical-align: top" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brandsList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_name"/>
        </el-select>
        <el-input v-trim v-model="listQuery.goods_key" placeholder="请输入商品名称/编码/条形码" prefix-icon="el-icon-search" clearable filterable style="width: 250px;vertical-align: top" class="filter-item" @blur="handleFilter" @keyup.enter.native="handleFilter" />
      </div>
      <el-table
        v-loading="listLoading"
        ref="multipleTable"
        :key="1"
        :row-key="getRowKeys"
        :data="productDataList"
        :height="300"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @selection-change="handleSelectionChange"
        @select-all="handleSelectAll"
        @select="handleSelect">
        <el-table-column :reserve-selection="true" type="selection" width="50" align="center"/>
        <el-table-column label="商品编码" prop="wdt_spec_no" align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌" prop="brand_name" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="指导价" prop="guide_price" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.guide_price) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getProductList" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleCloseDialog">取 消</el-button>
        <el-button type="primary" @click="handleSure">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
var map = new Map()
var newList = []
// api
import { GetShopByUser, GetWarehouseList, GetBrandList, GetBaseDataByCodetype } from '@/api/common'
import { GetProductList } from '@/api/distribution'
// methods
import { parseTime, amountFormat, validateIsEmpty } from '@/utils/index'
// components
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'ChooseProduct',
  components: { Pagination },
  props: {
    chooseDiglogVisible: {
      type: Boolean,
      default: false
    },
    parentChooseData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      listLoading: true,
      wareHouseList: [],
      brandsList: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        warehouse_name: 'G009'
      }, // 搜索条件
      total: 0,
      multipleSelection: [],
      indexArray: {}, // 对应仓库的当前选中的商品索引数组
      productDataList: [], // 弹窗中每次请求的页面数据
      selectedGoodsList: [], // 临时选中的数组
      selectedGoods: [], // 页面中的表格
      isNullChoosePro: false // 判断是否有选中的商品
    }
  },
  computed: {
    _chooseData: {
      get() {
        return this.multipleSelection
      },
      set(newValue) {
        this.$emit('update:parentChooseData', newValue)
      }
    },
    _productDataList: {
      get() {
        return this.productDataList
      }
    },
    _parentChooseData: {
      get: function() {
        return [...this.parentChooseData]
      },
      set: function() {}
    },
    // slove the wrong: Avoid mutating a prop directly since
    // the value will be overwritten whenever the parent component re-renders. Instead, use a data or computed property based on the prop's value.
    // Prop being mutated: "pvisible"
    visible: {
      get: function() {
        return this.chooseDiglogVisible
      },
      set: function(newValue) {
        this.$emit('update:chooseDiglogVisible', newValue)
      }
    }
  },
  watch: {
    _productDataList: function(newVal, oldVal) {
      if (newVal) {
        this.compareCheckedStatus(newVal)
      }
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {},
  updated() {
    // this.toggleSelection(this._parentChooseData, true);
  },
  methods: {
    amountFormat,
    /**
     * @description: 多选 multi-select
     * @param {type}
     * @return:
     */
    handleSelectionChange(rows) {
      this.multipleSelection = rows
    },
    handleSelect(selection, row) {
      this.isNullChoosePro = selection.length > 0
      if (this.selectedGoodsList.length && this.selectedGoodsList.length > 0) {
        let index
        index = this.isSelectedGoods(row, this.selectedGoodsList)
        if (index > -1) {
          this.selectedGoodsList.splice(index, 1)
        } else {
          this.selectedGoodsList.push(row)
        }
      } else {
        this.selectedGoodsList.push(row)
      }
      // todo
    //   this.multipleSelection.push(row);
    },
    // 判断是否存在的方法
    isSelectedGoods(row, list) {
      const rows = JSON.parse(JSON.stringify(row))
      // 是否选取 -1表示没选中
      return list.findIndex(item => {
        return item.uniqueCode === rows.uniqueCode
      })
    },

    /**
     * @description: 获取初始化数据 get init data
     * @param {type}
     * @return:
     */
    async getInfo() {
      await this.getWarehouseList()
      await this.getBrandList()
      this.getProductList()
    },
    /**
     * @description: 仓库列表
     * @param {type}
     * @return:
     */
    getWarehouseList() {
      // 仓库
      GetBaseDataByCodetype({ codetype: 'activity_warehouse' }).then(response => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          if (validateIsEmpty(res_content)) return
          this.wareHouseList = Object.freeze(res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // GetWarehouseList().then(response => {
      //   if (response.data.res_status_code == 0) {
      //     let res_content = response.data.res_content;
      //     if (validateIsEmpty(res_content)) return;
      //     this.wareHouseList = Object.freeze(res_content);
      //   } else {
      //     this.$message({
      //       type: "error",
      //       message: response.data.res_message
      //     });
      //   }
      // });
    },
    /**
     * @description: 品牌列表
     * @param {type}
     * @return:
     */
    getBrandList() {
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          if (validateIsEmpty(res_content)) return
          this.brandsList = Object.freeze(res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 商品列表 product list
     * @param {type}
     * @return:
     */
    getProductList() {
      this.listQuery['goods_list'] = this._parentChooseData.map(item => {
        return {
          wdt_spec_no: item.wdt_spec_no,
          warehouse_no: item.warehouse_no
        }
      })

      GetProductList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          if (validateIsEmpty(res_content)) return
          this.total = res_content.total_count
          const data_list = []
          res_content.data_list.map(item => {
            data_list.push(
              Object.assign({}, item, {
                uniqueCode: item.goods_no + '-' + item.warehouse_no
              })
            )
          })
          this.productDataList = Object.freeze(data_list)
          // todo
        //   this.toggleSelection(this.multipleSelection, true);
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 关闭 close the dialog
     * @param {type}
     * @return:
     */
    handleCloseDialog() {
      this.visible = false
    },
    /**
     * @description: 搜索 search
     * @param {type}
     * @return:
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getProductList()
    },
    /**
     * @description: 提交 submit
     * @param {type}
     * @return:
     */
    handleSure() {
      this.selectedGoods = JSON.parse(JSON.stringify(this.selectedGoodsList))
      const checkList = this.selectedGoods
      // 如果没有选中的数据
      //   if (!this.isNullChoosePro) {
      //     this.$message({
      //       type: "error",
      //       message: "至少选择一个列"
      //     });
      //     return false;
      //   }
      this.handleCloseDialog()
      this.$emit('update:parentChooseData', checkList)
    },
    /**
     * @description: compare data from parent to handle it is checked 对比父级传递过来的数据进行选中状态
     * @param arr {Array} 传递进来的数组 array current list data
     * @return:
     */
    compareCheckedStatus(arr) {
      const origindata = this._parentChooseData || this.selectedGoodsList
      this.selectedGoodsList = this._parentChooseData

      const currentListData = [...arr]

      if (validateIsEmpty(currentListData) || validateIsEmpty(origindata)) { return }
      //   let indexArray = this.indexArray;
      // current warehouse product list
      // 当前商品列表对应仓库的编码
      //   let currentListWarehouseNo = currentListData[0].warehouse_no;
      //   origindata.forEach(item => {
      //     indexArray[item.warehouse_no]
      //       ? ""
      //       : (indexArray[item.warehouse_no] = []);
      //     let index = currentListData
      //       .map(element => element.goods_no + "" + element.warehouse_no)
      //       .indexOf(item.goods_no + "" + item.warehouse_no);
      //     index >= 0 && indexArray[item.warehouse_no].push(index);
      //   });

      // if(validateIsEmpty(indexArray)) return;
      // this.multipleSelection
      // this.toggleSelection( indexArray[currentListWarehouseNo], true );
      this.toggleSelection(origindata, true)
    },
    /**
     * @description: dynamically control the selected status 动态控制选中项状态
     * @param {type}
     * @return:
     */
    toggleSelection(rows, status) {
      this.$nextTick(() => {
        if (rows && rows.length > 0) {
          this.productDataList.forEach(item => {
            rows.forEach((row, index) => {
              // toggleRowSelection(row, selected)切换行的选中状态
              // row:行数据,selected:不传为切换，true勾选,false取消
              // this.$refs.multipleTable.toggleRowSelection(this._productDataList[index],status);
              // todo
              if (item.uniqueCode === row.uniqueCode) {
                this.$refs.multipleTable.toggleRowSelection(item, status)
              }
            })
          })
        } else {
          this.$refs.multipleTable.clearSelection()
        }
      })
    },
    /**
     * @description: get row unique key 获取当前行的唯一编码
     * @param {type}
     * @return:
     */
    getRowKeys(row) {
      return row.uniqueCode
    },
    /**
     * @description: 全选
     * @param {type}
     * @return {type}
     */
    handleSelectAll(val) {
      // 全选
      if (val && val.length > 0) {
        val.forEach(row => {
          this.selectedGoodsList.push(row)
        })
        // 数组去重
        const newData = {}
        this.selectedGoodsList = this.selectedGoodsList.reduce((preVal, curVal) => {
          newData[curVal.uniqueCode] ? '' : (newData[curVal.uniqueCode] = true && preVal.push(curVal))
          return preVal
        }, [])
      } else {
        // 全不选 直接从数组中删除当页的数据
        for (let i = 0; i < this._productDataList.length; i++) {
          let index
          index = this.isSelectedGoods(this._productDataList[i], this.selectedGoodsList)
          if (index > -1) {
            this.selectedGoodsList.splice(index, 1)
          } else {
            this.selectedGoodsList.push(this._productDataList[i])
          }
        }
      }
    }

  }
}
</script>

