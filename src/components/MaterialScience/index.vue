<template>
  <el-dialog v-if="dialogMaterVisible" :visible.sync="dialogMaterVisible" :append-to-body="true" :title="isShow? '设置主包材' : '查看主包材'" :before-close="handleClose" width="800px" >
    <p v-if="existMainList.length > 0 || isShow" class="goods">【{{ oakSpec.wdt_goods_no }}】{{ oakSpec.goods_name }} </p>
    <!-- 没有主包材 -->
    <p v-if="existMainList.length < 1&& !isShow">该商品暂未设置主包材，<span class="button" @click="GetMainPackingMaterialDataSourceHandle">现在去设置</span>
    </p>
    <!-- 有主包材 -->
    <el-table v-if="existMainList.length > 0 && !isShow" :data="existMainList" border>
      <el-table-column label="主包材编码" prop="wdt_spec_no" width="100"/>
      <el-table-column label="主包材名称" prop="goods_name" />
    </el-table>
    <!-- 设置主包材 -->
    <el-table v-if="isShow" ref="multipleTable" key="wdt_spec_no" :data="existNoMainList" :row-key="getRowKeys" border @selection-change="handleSelectionChange">
      <el-table-column
        :reserve-selection="true"
        type="selection"
        width="55"/>
      <el-table-column label="商品编码" prop="wdt_spec_no" width="100"/>
      <el-table-column label="商品名称" prop="goods_name" />
    </el-table>
    <div slot="footer" class="dialog-footer">
      <el-button v-if="existMainList.length > 0 && !isShow" type="primary" @click="GetMainPackingMaterialDataSourceHandle">编辑</el-button>
      <template v-if="isShow" >
        <el-button @click="clearHandle">取消</el-button>
        <el-button type="primary" @click="submitHandle">保存</el-button>
      </template>
    </div>
  </el-dialog>
</template>
<script>
import {
  GetList,
  GetMainPackingMaterialDataSource,
  SetMainPackingMaterial
} from '@/api/shippingList'
import CommonTable from '@/components/CommonTable'
export default {
  components: { CommonTable },
  props: {
    oakSpec: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogMaterVisible: false,
      existMainList: [], // 主包材列表
      existNoMainList: [], // 设置主包材列表
      multipleSelection: [], // 多选
      isShow: false // 是否有主包材
    }
  },
  created() {
  },
  methods: {
    // 控制弹框显示
    openDialog() {
      this.dialogMaterVisible = true
    },
    // 获取查看主包材列表数据
    getList() {
      console.log('this.oakSpecNo', this.oakSpec)
      const params = {
        DocModel: 'OutCargo',
        queryName: 'GetMainPackingMaterial',
        Query: {
          OakSpecNo: this.oakSpec.goods_no
        }
      }
      GetList(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.existMainList = res.data.res_content
        }
      })
    },
    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 保存主包材数据
    submitHandle() {
      console.log('this.multipleSelection', this.multipleSelection)
      const list = this.multipleSelection.map(v => v.oak_spec_no)
      console.log('list', list)
      if (!list.length) {
        return this.$message({
          type: 'info',
          message: '请选择主包材！'
        })
      }
      const params = {
        oakSpecNo: this.oakSpec.goods_no,
        mainOakSpecNos: list
      }
      SetMainPackingMaterial(params).then(res => {
        this.clearHandle()
        this.getList()
      })
    },
    // 设置主包材列表接口
    GetMainPackingMaterialDataSourceHandle() {
      this.isShow = true
      const params = {
        oakSpecNo: this.oakSpec.goods_no
      }
      GetMainPackingMaterialDataSource(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.existNoMainList = res.data.res_content
          // 回显勾选
          if (this.existMainList.length < 1) return
          const Ids = this.existMainList.map(item => item.wdt_spec_no)
          this.multipleSelection = this.existNoMainList.filter(item => Ids.includes(item.wdt_spec_no))
          this.multipleSelection.forEach(item => {
            this.$refs.multipleTable.toggleRowSelection(item)
          })
        }
      })
    },
    clearHandle() {
      this.existNoMainList = []
      this.isShow = false
    },
    getRowKeys(row) {
      return row.wdt_spec_no // id为列表数据的唯一标识
    },
    // 关闭弹框
    handleClose() {
      this.existMainList = []
      this.existNoMainList = []
      this.dialogMaterVisible = false
      this.isShow = false
    }
  }
}
</script>
<style scoped>
.button {
  color: #4D939F;
  text-decoration: underline;
  cursor:pointer;
}
.goods {
  margin-bottom: 15px;
  margin-top: 0px;
}
</style>
