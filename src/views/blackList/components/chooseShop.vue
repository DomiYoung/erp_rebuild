/* eslint-disable vue/require-prop-types */
<template>
  <div id="launchArea" class="launchArea">
    <!-- 选择店铺 -->
    <el-dialog :title="title" :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" width="1200px">
      <!-- 选择店铺 -->
      <div v-if="tableType === 0">
        <el-form ref="form" :model="form" :inline="true">
          <el-form-item>
            <el-input
              v-trim v-model="form.seller_shop"
              placeholder="店铺名称"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-trim v-model="form.name"
              placeholder="客户主体"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-trim v-model="form.receiver_phone"
              placeholder="联系电话"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-trim v-model="form.receiver_address"
              placeholder="收件地址"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-trim v-model="form.seller_nickname"
              placeholder="客户网名"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          </el-form-item>
        </el-form>
        <div class="table_flex">
          <div>
            <el-table
              v-loading="loading"
              ref="multipleTable"
              :data="tableData"
              :row-style="rowStyle"
              style="width: 100%"
              height="380"
              header-cell-class-name="headerstyle"
              border
              fit
              stripe
              highlight-current-row
              @select="selectChangeRow"
              @select-all="selectAll"
              @row-click="handleRowClick"
              @selection-change="selectionChange"
            >
              <!-- @selection-change="selectChange" -->
              <el-table-column type="selection" width="50" align="center" />
              <el-table-column label="店铺名称" prop="seller_shop" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="客户主体" prop="name" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="客户网名" prop="seller_nickname" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="收货电话" prop="receiver_phone" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="详细地址" prop="receiver_address" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="旺旺ID" prop="wwid" align="center" />
              <el-table-column :show-overflow-tooltip="true" label="店铺链接" prop="seller_shop_shop_link" align="center" />
            </el-table>
            <el-footer>
              <el-pagination
                :current-page="form.page_no"
                :page-sizes="[50, 100, 150, 200]"
                :page-size="form.page_size"
                :total="total"
                class="pagination"
                layout="total,prev, pager, next, sizes"
                @current-change="handleCurrentChange"
                @size-change="handleSizeChange"
              />
            </el-footer>
          </div>
          <div>
            <el-table :data="SelectTableData" :row-style="rowStyle" style="width: 100%" height="380" header-cell-class-name="headerstyle" border fit stripe highlight-current-row>
              <!-- 店铺名称 -->
              <el-table-column v-if="chooseType === 0" :label="labelName" prop="seller_shop" align="center" />
              <!-- 客户网名 -->
              <el-table-column v-if="chooseType === 2" :label="labelName" prop="seller_nickname" align="center" />
              <!-- 客户主体 -->

              <el-table-column v-if="chooseType === 1" :label="labelName" prop="name" align="center" />
              <el-table-column label="去除" width="80" align="center">
                <template slot-scope="scope">
                  <el-button type="text" size="large" icon="el-icon-delete" @click.native.prevent="del(scope.$index, scope.row)"/>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <div v-if="tableType === 1">
        <!-- 选择品牌 -->
        <el-form ref="form" :model="form" :inline="true">
          <el-form-item>
            <el-input
              v-trim v-model="form.brand_name"
              placeholder="店铺名称"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          </el-form-item>
        </el-form>
        <div class="table_flex">
          <div>
            <el-table
              v-loading="loading"
              ref="multipleTable"
              :data="tableData"
              :row-style="rowStyle"
              style="width: 100%"
              height="380"
              header-cell-class-name="headerstyle"
              border
              fit
              stripe
              highlight-current-row
              @select="selectChangeRow"
              @select-all="selectAll"
              @row-click="handleRowClick"
              @selection-change="selectionChange"
            >
              <el-table-column type="selection" width="50" align="center" />
              <el-table-column label="品牌名称" prop="brand_name" align="center" />
            </el-table>
            <el-footer>
              <el-pagination
                :current-page="form.page_no"
                :page-sizes="[50, 100, 150, 200]"
                :page-size="form.page_size"
                :total="total"
                class="pagination"
                layout="total,prev, pager, next, sizes"
                @current-change="handleCurrentChange"
                @size-change="handleSizeChange"
              />
            </el-footer>
          </div>
          <div>
            <el-table :data="SelectTableData" :row-style="rowStyle" style="width: 100%" height="380" header-cell-class-name="headerstyle" border fit stripe highlight-current-row>
              <el-table-column :label="labelName" prop="brand_name" align="center" />
              <el-table-column label="去除" width="80" align="center">
                <template slot-scope="scope">
                  <el-button type="text" size="large" icon="el-icon-delete" @click.native.prevent="del(scope.$index, scope.row)"/>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <!-- 选择商品 -->
      <div v-if="tableType === 2">
        <el-form ref="form" :model="form" :inline="true">
          <el-form-item>
            <el-select
              v-trim v-model="form.brand_code"
              class="filter-item"
              style="width: 150px"
              placeholder="品牌名称"
              filterable
              clearable
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            >
              <el-option v-for="(item, index) in brandArr" :key="index" :label="item.brand_name" :value="item.brand_code" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-input
              v-trim v-model="form.goods_name"
              placeholder="商品名称"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>

          <el-form-item>
            <el-input
              v-trim v-model="form.goods_no"
              placeholder="商品编码"
              class="filter-item"
              clearable
              filterable
              style="width: 150px"
              @keyup.enter.native="handleFilter"
              @change="handleFilter"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          </el-form-item>
        </el-form>
        <div class="table_flex">
          <div>
            <el-table
              v-loading="loading"
              ref="multipleTable"
              :data="tableData"
              :row-style="rowStyle"
              style="width: 100%"
              height="380"
              header-cell-class-name="headerstyle"
              border
              fit
              stripe
              highlight-current-row
              @select="selectChangeRow"
              @select-all="selectAll"
              @row-click="handleRowClick"
              @selection-change="selectionChange"
            >
              <el-table-column type="selection" width="50" align="center" />
              <el-table-column label="商品编码" prop="goods_no" align="center" />
              <el-table-column label="商品别名/名称" prop="goods_name" align="center" />
            </el-table>
            <el-footer>
              <el-pagination
                :current-page="form.page_no"
                :page-sizes="[50, 100, 150, 200]"
                :page-size="form.page_size"
                :total="total"
                class="pagination"
                layout="total,prev, pager, next, sizes"
                @current-change="handleCurrentChange"
                @size-change="handleSizeChange"
              />
            </el-footer>
          </div>
          <div>
            <el-table :data="SelectTableData" :row-style="rowStyle" style="width: 100%" height="380" header-cell-class-name="headerstyle" border fit stripe highlight-current-row>
              <el-table-column label="已选商品" prop="goods_no" align="center" />
              <el-table-column label="品牌名称" prop="brand_name" align="center" />
              <el-table-column label="去除" width="80" align="center">
                <template slot-scope="scope">
                  <el-button type="text" size="large" icon="el-icon-delete" @click.native.prevent="del(scope.$index, scope.row)"/>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="cancleVisible()">取 消</el-button>
        <el-button type="primary" @click="submit()">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetGoods_Brand // 获取品牌列表
} from '@/api/blackList/BlacklistDetails'
import {
  GetshopInfo, // 搜索店铺信息
  initBrand, // 查询品牌信息
  GetGoods // 获取商品信息
} from '@/api/blackList/BlacklistManagement'
import { deepClone } from '@/utils/index'
export default {
  name: 'LaunchArea',
  components: {
    // 组件的引用
  },
  props: {
    // 父辈向子辈传参
    rowsArr: {
      type: Array,
      default: Array
    },
    // 从父组件反传过来的是否添加其他信息的标识，用来判断有重复信息的时候是否需要弹出添加其他信息的弹框

    sonAddAll: {
      // type: Number,
      // default: Number
    },
    chooseType: {
      // type: Number,
      // default: Number
    },
    // 判断进来是展示选择店铺还是选择品牌，还是选择商品
    tableType: {
      // type: Number,
      // default: Number
    }
  },
  data() {
    return {
      visible: false,
      rowStyle: { height: '30px' },
      // 选择店铺
      total: 0,
      tableData: [],
      loading: false,
      form: {
        page_size: 50,
        page_no: 1,
        seller_shop: '',
        name: '',
        receiver_phone: '',
        receiver_address: '',
        seller_nickname: '',
        brand_name: '',
        brand_code: '',
        goods_name: '',
        goods_no: ''
      },
      SelectTableData: [],
      multipleSelection: [],
      title: '选择店铺',
      labelName: '已选店铺名称',
      // 品牌名称下拉数组
      brandArr: [],
      comfirm_visible: true,
      addAll_flag: 0,
      // 定义 ids 接收传过来的id集合
      ids: [],
      ids_flag: 0
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    // 此处必须深度拷贝，不然会有影响
    this.SelectTableData = deepClone(this.rowsArr)
    // this.SelectTableData = this.rowsArr
    //  循环遍历拿到id
    this.ids = []
    this.rowsArr.forEach(item => {
      this.ids.push(item.id)
    })
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    if (this.chooseType === 0) {
      this.title = '选择店铺'
      this.labelName = '已选店铺名称'
      this.initShopInfo()
    } else if (this.chooseType === 2) {
      this.title = '选择客户网名'
      this.labelName = '已选客户网名'
      this.initShopInfo()
    } else if (this.chooseType === 1) {
      this.title = '选择客户主体'
      this.labelName = '已选客户主体'
      this.initShopInfo()
    } else if (this.chooseType === 7) {
      // 这里是选择品牌按钮进来的，应该调用选择品牌
      this.title = '选择品牌'
      this.labelName = '已选品牌'
      this.initBrand()
    } else if (this.chooseType === 8) {
      // 这里是选择商品按钮进来的，应该调用选择商品
      this.title = '选择商品'
      // 获取品牌列表
      this.GetGoods_Brand()
      this.GetGoods()
    }
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    /**
     * 如果是选择品牌和商品，就要根据id去判断包括删除和去重
     * 其他的需要根据店铺名称去判断
     */
    // 方法

    /**
     *  选择店铺数据
     */
    handleFilter() {
      this.form.page_no = 1
      if (this.chooseType === 0 || this.chooseType === 1 || this.chooseType === 2) {
        // 查询店铺信息
        this.initShopInfo()
      } else if (this.chooseType === 7) {
        // 查询品牌信息
        this.initBrand()
      } else if (this.chooseType === 8) {
        // 查询商品信息
        this.GetGoods()
      }
    },
    // 搜索店铺信息
    initShopInfo() {
      this.loading = true
      const params = {
        page_size: this.form.page_size,
        page_no: this.form.page_no,
        seller_shop: this.form.seller_shop,
        name: this.form.name,
        receiver_phone: this.form.receiver_phone,
        receiver_address: this.form.receiver_address,
        seller_nickname: this.form.seller_nickname
      }
      GetshopInfo(params).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.tableData = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          // this.backSelected()
          setTimeout(() => {
            this.SelectTableData.forEach((pItem, pIndex) => {
              this.tableData.forEach(item => {
                // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分

                if (this.chooseType === 7) {
                  if (item.brand_code === pItem.brand_code) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else if (this.chooseType === 8) {
                  if (item.goods_no === pItem.goods_no) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else {
                  if (item.seller_shop === pItem.seller_shop) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                }
              })
            })
          }, 50)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 查询品牌信息
    initBrand() {
      this.loading = true
      const params = {
        brand_name: this.form.brand_name,
        page_size: this.form.page_size,
        page_no: this.form.page_no
      }
      initBrand(params).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.tableData = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          // this.backSelected()
          setTimeout(() => {
            this.SelectTableData.forEach((pItem, pIndex) => {
              this.tableData.forEach(item => {
                // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
                if (this.chooseType === 7) {
                  if (item.brand_code === pItem.brand_code) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else if (this.chooseType === 8) {
                  if (item.goods_no === pItem.goods_no) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else {
                  if (item.seller_shop === pItem.seller_shop) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                }
              })
            })
          }, 50)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 查询商品信息
    GetGoods() {
      this.loading = true
      const params = {
        goods_name: this.form.goods_name,
        // brand_name: this.form.brand_name,
        brand_code: this.form.brand_code,
        goods_no: this.form.goods_no,
        page_size: this.form.page_size,
        page_no: this.form.page_no
      }
      GetGoods(params).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.tableData = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
          // this.backSelected()
          setTimeout(() => {
            this.SelectTableData.forEach((pItem, pIndex) => {
              this.tableData.forEach(item => {
                // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
                if (this.chooseType === 7) {
                  if (item.brand_code === pItem.brand_code) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else if (this.chooseType === 8) {
                  if (item.goods_no === pItem.goods_no) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                } else {
                  if (item.seller_shop === pItem.seller_shop) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  }
                }
              })
            })
          }, 50)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 分页组件事件
    handleCurrentChange(val) {
      this.form.page_no = val
      if (this.chooseType === 0 || this.chooseType === 1 || this.chooseType === 2) {
        // 查询店铺信息
        this.initShopInfo()
      } else if (this.chooseType === 7) {
        // 查询品牌信息
        this.initBrand()
      } else if (this.chooseType === 8) {
        // 查询商品信息
        this.GetGoods()
      }
    },
    // 分页组件事件
    handleSizeChange(val) {
      this.form.page_no = 1
      this.form.page_size = val
      if (this.chooseType === 0 || this.chooseType === 1 || this.chooseType === 2) {
        // 查询店铺信息
        this.initShopInfo()
      } else if (this.chooseType === 7) {
        // 查询品牌信息
        this.initBrand()
      } else if (this.chooseType === 8) {
        // 查询商品信息
        this.GetGoods()
      }
    },
    // 勾选框事件
    // selectChange(val) {},
    // 全选事件
    selectAll(selection) {
      this.selection = deepClone(selection)
      this.SelectTableData = this.SelectTableData.concat(this.selection)
      // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
      if (this.chooseType === 7) {
        this.SelectTableData = this.uniqueBrand_code(this.SelectTableData)
      } else if (this.chooseType === 8) {
        this.SelectTableData = this.uniqueGoods_no(this.SelectTableData)
      } else {
        this.SelectTableData = this.unique(this.SelectTableData)
      }
      // 全选全部取消之后是拿到当前 tabele 表格中所有的数据，一对一把选择框中的数据删掉
      if (this.selection.length === 0) {
        // this.SelectTableData = []
        this.tableData.forEach((pItem, pIndex) => {
          this.SelectTableData.forEach((item, index) => {
            // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
            if (this.chooseType === 7) {
              if (pItem.brand_code === item.brand_code) {
                this.SelectTableData.splice(index, 1)
              }
            } else if (this.chooseType === 8) {
              if (pItem.goods_no === item.goods_no) {
                this.SelectTableData.splice(index, 1)
              }
            } else {
              if (pItem.seller_shop === item.seller_shop) {
                this.SelectTableData.splice(index, 1)
              }
            }
          })
        })
      }
    },
    // 点击行触发，选中或不选中复选框
    handleRowClick(row, column, event) {
      this.$refs.multipleTable.toggleRowSelection(row)
      this.selectChangeRow(this.multipleSelection, row)
    },
    selectionChange(val) {
      this.multipleSelection = val
    },
    // 单行选中事件
    selectChangeRow(selection, row) {
      // 每次点击的时候去已经勾选的数组里面做判断，如果有就删除，如果没有就添加
      if (selection.length === 0) {
        //  selection.length === 0 指的是勾选了已经勾选的数据
        this.SelectTableData.forEach((item, index) => {
          // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
          if (this.chooseType === 7) {
            if (item.brand_code === row.brand_code) {
              this.SelectTableData.splice(index, 1)
            }
          } else if (this.chooseType === 8) {
            if (item.goods_no === row.goods_no) {
              this.SelectTableData.splice(index, 1)
            }
          } else {
            if (item.seller_shop === row.seller_shop) {
              this.SelectTableData.splice(index, 1)
            }
          }
        })
      } else {
        selection.forEach(item => {
          // 代表勾选了没有被勾选的数据
          // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
          if (this.chooseType === 7) {
            if (item.brand_code === row.brand_code) {
              // 把选择出来的当前行放出来
              this.row = deepClone(row)
              this.SelectTableData.push(this.row)
            } else {
              // 在this.giftTableData中删除这一行
              this.SelectTableData.forEach((item, index) => {
                if (item.brand_code === row.brand_code) {
                  this.SelectTableData.splice(index, 1)
                }
              })
            }
          } else if (this.chooseType === 8) {
            if (item.goods_no === row.goods_no) {
              // 把选择出来的当前行放出来
              this.row = deepClone(row)
              this.SelectTableData.push(this.row)
            } else {
              // 在this.giftTableData中删除这一行
              this.SelectTableData.forEach((item, index) => {
                if (item.goods_no === row.goods_no) {
                  this.SelectTableData.splice(index, 1)
                }
              })
            }
          } else {
            if (item.seller_shop === row.seller_shop) {
              // 把选择出来的当前行放出来
              this.row = deepClone(row)
              this.SelectTableData.push(this.row)
            } else {
              // 在this.giftTableData中删除这一行
              this.SelectTableData.forEach((item, index) => {
                if (item.seller_shop === row.seller_shop) {
                  this.SelectTableData.splice(index, 1)
                }
              })
            }
          }
        })
      }
    },
    // 前端删除勾选表格的数据
    del(index, row) {
      this.SelectTableData.splice(index, 1)
      // 在删除已选店铺数据的时候，要去除店铺列表的勾选框
      this.tableData.forEach(item => {
        // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
        if (this.chooseType === 7) {
          if (item.brand_code === row.brand_code) {
            this.$refs.multipleTable.toggleRowSelection(item, false)
          }
        } else if (this.chooseType === 8) {
          if (item.goods_no === row.goods_no) {
            this.$refs.multipleTable.toggleRowSelection(item, false)
          }
        } else {
          if (item.seller_shop === row.seller_shop) {
            this.$refs.multipleTable.toggleRowSelection(item, false)
          }
        }
      })
    },

    // 数组去重
    unique(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.seller_shop) && res.set(arr.seller_shop, 1))
    },
    // 根据id去重
    uniqueId(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.id) && res.set(arr.id, 1))
    },
    // 7是品牌--根据brand_code区分 8是商品--根据 goods_no 区分
    uniqueBrand_code(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.brand_code) && res.set(arr.brand_code, 1))
    },
    uniqueGoods_no(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.goods_no) && res.set(arr.goods_no, 1))
    },
    // 请求品牌列表下拉菜单的数据
    GetGoods_Brand() {
      GetGoods_Brand().then(res => {
        if (res.data.res_status_code === '0') {
          this.brandArr = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击模态款的取消
    cancleVisible() {
      // this.$refs.multipleTable.clearSelection()
      this.visible = false
    },
    // 点击确定按钮的确认弹框
    submit() {
      const select_ids = []
      this.SelectTableData.forEach(item => {
        select_ids.push(item.id)
      })
      // 判断两个数组是否完全相同，如果相同就代表数据没有改变，还是从表格拿来的数据，没有进行新的修改。不用弹出去添加的弹框。直接取消弹框
      if (JSON.stringify(select_ids.sort()) === JSON.stringify(this.ids.sort()) && this.sonAddAll === 1) {
        this.visible = false
      } else {
        if (this.chooseType === 7 || this.chooseType === 8) {
          // 如果是选择品牌或者选择数据的话就不用弹框确定添加不添加了
          this.$emit('transData', this.SelectTableData)
          this.visible = false
        } else {
          const contentArr = []
          // this.SelectTableData.forEach(item => {
          //   contentArr.push(item.seller_shop)
          // })
          let title = ''
          if (this.chooseType === 0) {
            title = '店铺名称'
            this.SelectTableData.forEach(item => {
              contentArr.push(item.seller_shop)
            })
          } else if (this.chooseType === 1) {
            title = '客户主体'
            this.SelectTableData.forEach(item => {
              contentArr.push(item.name)
            })
          } else if (this.chooseType === 2) {
            title = '客户网名'
            this.SelectTableData.forEach(item => {
              contentArr.push(item.seller_nickname)
            })
          }
          this.$confirm('您所添加的"' + contentArr.toString() + '"的' + title + '有其他信息可以设置，请确认是否添加其他信息', '提示', {
            distinguishCancelAndClose: true,
            confirmButtonText: '去添加',
            cancelButtonText: '不添加',
            type: 'warning'
          })
            .then(() => {
              /**
               *  这一步操作是把勾选上的所有信息都回填到信息列表中，采用 push 数据的方法
               */
              // this.$emit('addAll_flag', 1)
              this.addAll_flag = 1
              this.$emit('transData', this.SelectTableData)
              this.visible = false
            })
            .catch(action => {
              if (action === 'cancel') {
                /**
                 *   在这里操作是把当前页面选中的内容仅添加店铺信息，其他信息不做回填
                 *   采用替换数据的方法
                 */
                // this.$emit('addAll_flag', 0)
                this.addAll_flag = 0
                this.$emit('transData', this.SelectTableData)
                this.visible = false
              }
            })
        }
      }
    }
  }
}
</script>
<style scoped lang='scss'>
.table_flex {
  display: flex;
}
.table_flex div:nth-child(1) {
  flex: 3;
}
.table_flex div:nth-child(2) {
  flex: 1;
}
.el-table__header-wrapper .el-checkbox {
  display: none;
}
</style>
