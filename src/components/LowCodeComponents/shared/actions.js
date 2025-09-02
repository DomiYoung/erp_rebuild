/*
 * @Author: etong
 * @Date: 2023-04-10 17:41:07
 * @LastEditTime: 2023-05-29 11:17:21
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\actions.js
 * Think first, Program later
 */
import { exportBlob } from '@/utils/index'
import Apis from '@/api/commonPage/lowcode.js'
export const actions = {
  /**
   * @description: 新增一行
   * @param {*}
   * @return {*}
   */
  addRow: function({ list, row, key }) {
    this.$emit('add-items', { row, key })
  },
  /**
   * @description:
   * @return {*}
   */
  formTopDelete: function({
    list,
    key,
    rows,
    deleteList,
    primaryKeyFields
  }) {
    // 获取选中行的 id_9 值，并将选中的行添加到 deleteList
    // const selectedRowIds = rows.map(row => {
    //   deleteList[key] = deleteList[key] || []
    //   deleteList[key].push({ 'id_9': row['id_9'] })
    //   return row['id_9']
    // })

    // 发出一个事件，而不是直接修改 this.localList
    this.$emit('delete-items', { rows, key, primaryKeyFields })

    // 清空选中的行
    rows.length = 0
  },
  /**
   * @description: 跳转链接模式
   * @param {*}
   * @return {*}
   */
  link: function({ url }) {
    console.log('url', url)
    // TODO:是否内外连接跳转到指定的URL?
    if (false && url) {
      window.location.href = url
    } else {
      this.$router.push({
        name: 'commonTemplate',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
          // type: 1, // 1 新增 2 修改 3 查看 4复制
        },
        params: {
          id: 4
        }
      })
    }
  },
  /**
   * @description: 导出
   * @param {*}
   * @return {*}
   */
  export: function(item, paramsData) {
    console.log('item', item)
    console.log('paramsData', paramsData)
    Apis.ExportList({
      ...paramsData
    }).then(res => {
      exportBlob(res)
    }).catch((err) => {
      console.log('导出出错原因：' + err)
    })
  },
  /**
   * @description: 列表删除
   * @return {*}
   */
  listDel: function(item, paramsData) {
    console.log('this.vo_info', this.vo_info.id())
    this.$nextTick(() => {
      console.log('paramsData', paramsData)
      const paramsDataArr = [paramsData].slice()
      const query = {
        physicalDel: item['physicalDel'] || false,
        voId: this.vo_info.id(),
        boId: this.vo_info.mainBoId(),
        keys: paramsDataArr.map(param => ({ id: param['wdt_spec_no'] }))
      }
      const msg = '确认删除？'
      // if (tipMsg) msg = tipMsg
      this.$confirm(`${msg}`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Apis.Delbomodel({
              ...query
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            }).catch(err => {
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    })
  },
  /**
   * @description: 打开vo
   * @return {*}
   */
  openVo: function(params, row) {
    this.$refs.Recombination.handleOpenDialog()
  }
}
