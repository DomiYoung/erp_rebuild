import {
  GetBaseData,
  GetBaseDataInt,
  ViewLog,
  CheckUserPower
} from '@/api/common'
import { GetUserListField } from '@/api/erpCommon'
import { deepClone, exportBlob, editRoute } from '@/utils/index'
import commonListApis from '@/api/commonPage/commonList'
import CommonApis from '@/api/commonPage/common.js'
import commonFormApis from '@/api/commonPage/commonForm'

export default {
  data() {
    const {
      query: {
        backPath,
        type,
        id
      },
      path
    } = this.$route
    const module = path.split('/')[1] || ''
    return {
      detailId: id,
      exportExcelFlag: false, // 导出excel事件
      backPath,
      module,
      detailType: +type
    }
  },
  created() {

  },
  mounted() {},
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }
  },
  methods: {
    exportBlob,
    /**
     * @param {function} GetBaseData 通用的方法来获取下拉base数据源
     * @param {Object} codetypes 参数对象
     * @return {Array} 获取的 base 数据源
     */
    async fetchBaseInfo(codetypes) {
      try {
        const response = await GetBaseData({
          codetypes
        })
        if (+response.data.res_status_code === 0) {
          return response.data.res_content // 成功时返回数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          return null // 错误时返回null
        }
      } catch (error) {
        this.$message.error('An error occurred while fetching base data.')
        return null // 捕获异常时返回null
      }
    },

    /**
     * @param {function} GetBaseDataInt 通用的方法来获取下拉base数据源
     * @param {Object} codetypes 参数对象
     * @return {Array} 获取的 base 数据源
     */
    async fetchBaseIntInfo(codetypes) {
      try {
        const response = await GetBaseDataInt({
          codetypes
        })
        if (+response.data.res_status_code === 0) {
          return response.data.res_content // 成功时返回数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          return null // 错误时返回null
        }
      } catch (error) {
        this.$message.error('An error occurred while fetching base data.')
        return null // 捕获异常时返回null
      }
    },

    /**
     * @description: 通用的方法返回
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push({
            path: latestView.path,
            query: {
              ...latestView.query, // 合并 latestView 中的 query 参数
              id: +this.detailId, // 当前id 否则上下页会有问题
              t: +new Date() // 添加或更新时间戳
            }
          })
        } else {
          this.$router.push('/')
        }
      }
    },

    /**
     * 添加视图日志记录。
     * 此方法会调用一个 API 接口来记录用户的视图日志。
     * 当 API 响应表明请求失败时，会显示错误信息。
     *
     * @param {string} docModel - 文档模型的标识，用于确定操作的具体文档类型。
     * @param {string} detailId - 业务订单的唯一标识，用于记录日志。
     */
    async onViewLog(docModel, detailId) {
      try {
        const response = await ViewLog({
          biz_order_id: detailId,
          doc_model: docModel
        })

        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: '日志记录失败: ' + error.message
        })
      }
    },

    /**
     * 根据指定参数异步获取页面数据。
     * 可以选择性地获取单个记录的详细信息或者明细列表数据。
     * @param {Object} options - 包含控制参数的对象。
     * @param {boolean} options.fetchSingle - 是否获取单个记录的详细信息。
     * @param {boolean} options.fetchList - 是否获取明细列表数据。
     * @param {Object} options.singleParams - 获取单个记录详细信息的参数。
     * @param {Object} options.listParams - 获取明细列表数据的参数。
     * @return {Object} 返回包含单个记录详细信息和/或明细列表数据的对象。
     */
    async onPageData({
      fetchSingle = false,
      fetchList = false,
      singleParams = {},
      listParams = {}
    }) {
      let combinedData = {}
      try {
        const fetchers = []
        if (fetchSingle) {
          fetchers.push(this.GetSingleById(singleParams))
        }
        if (fetchList) {
          fetchers.push(this.GetPageList(listParams))
        }
        const responses = await Promise.all(fetchers)
        if (fetchSingle && fetchList) {
          // 如果两个接口都调用，结合两个响应
          const [singleResponse, listResponse] = responses
          combinedData = {
            ...singleResponse,
            detail_list: listResponse || []
          }
        } else if (fetchSingle) {
          // 如果只调用了 GetSingleById
          const [singleResponse] = responses
          combinedData = {
            ...singleResponse
          }
        } else if (fetchList) {
          // 如果只调用了 GetPageList
          const [listResponse] = responses
          combinedData = {
            detail_list: listResponse || []
          }
        }
      } catch (error) {
        this.$message.error('请求发生错误')
      }

      return combinedData
    },

    /**
     * 异步获取单个记录的详细信息。
     * 使用提供的参数调用 API，获取特定记录的数据。
     * @param {Object} params - API请求所需的参数。
     * @param {number} params.id - 需要获取数据的记录ID。
     * @param {string} params.docModel - 文档模型，用于指定数据模型。
     * @param {string} params.queryName - 查询名称，用于指定API的查询配置。
     * @return {Object|null} 返回包含单个记录详细信息的对象，如果请求失败则返回 null。
     */
    async GetSingleById(params) {
      try {
        const { module, ...restParams } = params
        const res = await commonFormApis.GetDocumentById({
          module: module,
          params: restParams
        })

        if (res.data.res_status_code === '0') {
          return deepClone(res.data.res_content.info) // 返回 info 对象
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: '请求发生错误'
        })
      }
    },

    /**
     * 处理翻页逻辑。
     * @param {string} direction 翻页方向 ('up' 或 'down')
     * @param {Function} customHandler 自定义的处理函数，接受翻页后的ID
     */
    onPageTurn(direction, customHandler) {
      const offset = direction === 'up' ? -1 : 1
      if ((offset === -1 && !this.btnPrev) || (offset === 1 && !this.btnNext)) {
        this.$message({
          type: 'error',
          message: `没有${direction === 'up' ? '上' : '下'}一条了`
        })
        return
      }
      // 通过传入的 customHandler 回调函数来允许外部调用
      if (typeof customHandler === 'function') {
        customHandler(this.detailId, offset)
      }
    },

    /**
     * 根据提供的参数异步获取翻页ID。
     * @param {Object} params - 包含所有必要参数的对象。
     * @param {number} params.id - 当前的ID，用来计算下一个或前一个ID。
     * @param {number} params.offset - 获取新ID时要应用的偏移量。正数表示获取下一个ID，负数表示获取前一个ID。
     * @param {number} params.module - 对应的微服务名
     * @param {string} params.docModel - 文档模型，指定获取ID的数据模型。
     * @param {string} params.queryName - 查询名称，指定用于获取ID的查询配置。
     * @param {Function} params.loadPageDataCallback - 加载页面数据的回调函数，当获取到新的ID且偏移量不为0时调用。
     */
    async onPageTurningId({
      id,
      offset,
      module,
      docModel,
      queryName,
      loadPageDataCallback
    }) {
      try {
        // 调用API获取翻页ID
        const response = await commonFormApis.GetPageTurningId({
          module: module,
          params: {
            docModel,
            id: +id,
            offset,
            queryName
          }
        })

        // 检查响应状态
        if (response.data.res_status_code === '0') {
          const res_content = response.data.res_content
          // 设置翻页按钮的启用状态
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward

          // 如果偏移量不为0且提供了回调函数，则调用该函数
          if (offset !== 0) {
            this.detailId = res_content.info
            editRoute(this.$route, this.detailId)
            typeof loadPageDataCallback === 'function' &&
                  loadPageDataCallback(res_content.info)
          }
        } else {
          // 如果响应状态码不是'0'，显示错误消息
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        // 捕获并处理错误
        this.$message({
          type: 'error',
          message: '请求发生错误'
        })
      }
    },

    /**
     * 异步获取明细列表数据（不翻页）。
     * 使用提供的参数调用 API，获取明细列表。
     * @param {Object} params - API请求所需的参数。
     * @param {string} params.docModel - 文档模型，用于指定数据模型。
     * @param {Object} params.Query - 查询条件。
     * @param {string} params.queryName - 查询名称，用于指定API的查询配置。
     * @return {Array|null} 返回包含明细列表数据的数组，如果请求失败则返回 null。
     */
    async GetPageList(params) {
      try {
        const { module, ...restParams } = params
        const res = await commonListApis.GetList({
          module: module,
          params: restParams
        })

        if (res.data.res_status_code === '0') {
          return res.data.res_content // 返回 list 数组
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('请求发生错误')
      }
    },

    /**
     * 异步获取列表数据（翻页）。
     * 使用提供的参数调用 API，获取明细列表。
     * @param {Object} params - API请求所需的参数。
     * @param {string} params.docModel - 文档模型，用于指定数据模型。
     * @param {Object} params.Query - 查询条件。
     * @param {string} params.queryName - 查询名称，用于指定API的查询配置。
     * @return {Array|null} 返回包含明细列表数据的数组，如果请求失败则返回 null。
     */
    async GetPageTurnList(params) {
      try {
        const { module, ...restParams } = params
        const res = await commonListApis.GetDocumentPageList({
          module,
          params: restParams
        })

        if (res.data.res_status_code === '0') {
          return res.data.res_content || {}
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('请求发生错误')
      }
    },

    /**
     * @description: 根据表头名称查询动态表头列表
     * @param {string} function_method - 表头名称
     * @return {Object} 动态表头列表
     */
    async getUserFieldList(function_method) {
      try {
        const res = await GetUserListField({
          function_method
        })
        if (res.data.res_status_code === '0') {
          return res.data.res_content.field_list || [] // 返回 list 数组
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('请求发生错误')
      }
    },

    /**
     * @description: 选中input中的文字
     * @param {string} event - 输入框内容
     */
    focusInputSelected(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 转换数组为字符串,多用于明细导出
     * @param {*} query
     * @return {*}
     */
    onConvertArraysToStrings(query) {
      // 检查 query 是否是一个非空对象
      if (query && typeof query === 'object' && Object.keys(query).length > 0) {
        Object.keys(query).forEach((key) => {
          if (Array.isArray(query[key])) {
            query[key] = query[key].join(',')
          }
        })
        return query
      } else {
        // 如果 query 为空或不是对象，则返回原始 query 或一个空对象
        return query
      }
    },

    /**
     * @description: el-input 文本框校验小数位数
     * @param {Boolean} value - 需要校验的值
     * @param {string} decimalPlaces - 默认校验2位小数， 0 整数  3 三位小数
     */
    handleInput(value, decimalPlaces = 2) {
      if (decimalPlaces === 0) {
        // 提取以数字开头的连续数字（整数部分）
        const intValue = value.match(/^\d+/)
        return intValue ? intValue[0] : ''
      }

      // 处理允许小数的情况
      value = value.replace(/[^\d.]/g, '')
      if (value.startsWith('.')) {
        value = value.substr(1)
      }
      const parts = value.split('.')
      if (parts.length > 1) {
        parts[1] = parts[1].substring(0, decimalPlaces)
        value = parts[0] + '.' + parts[1]
      }
      return value
    },

    /**
     * 处理导出 Excel 文件的逻辑。
     * @param {Object} exportParams - 包含导出所需参数的对象。
     * @param {string} exportParams.module - 用于导出的模块名，指定 API 请求的目标模块。
     * 其他属性（例如 page_size, page_no 等）将作为 API 请求的参数。
     *
     * 此方法尝试调用 API 来导出文档列表，并处理响应结果。
     * 如果 API 调用成功，将使用 exportBlob 函数来处理响应数据并触发下载。
     * 如果调用失败，会显示一个错误信息。
     *
     * 方法中使用了 JavaScript 的解构赋值来分离模块名和其余参数，
     * 以确保 API 请求的参数对象不包含模块名。
     *
     * @return {void}
     */
    async onExportExcel(exportParams) {
      this.exportExcelFlag = true

      try {
        const { module, ...restExportParams } = exportParams
        const response = await commonListApis.ExportDocumentList({
          module: module,
          params: restExportParams
        })

        if (
          response.data.res_status_code &&
            response.data.res_status_code !== 0
        ) {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: 1000
          })
        } else {
          exportBlob(response)
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: '导出失败',
          duration: 1000
        })
        console.error('Export failed:', error)
      } finally {
        this.exportExcelFlag = false
      }
    },

    /**
     * @description: 添加行号排序方法：当明细列表添加、删除等操作数据变化后，对行号重新排序
     * @param {string} formData - 主表单字段
     * @param {string} detail_list - 明细列表字段
     * @param {string} key - 自定义行号字段
     * @param {string} code - 明细行批次号处理
     */
    mixinListLineNoSort(formData, detail_list, key, detailListKey, uniqueKey, selectKey) {
      const list = [...detail_list]
      list.forEach((el, index) => {
        el[key || 'line_no'] = index + 1
      })
      this.$set(this[formData], [detailListKey || 'detail_list'], list)
      this.$nextTick(() => {
        this.$forceUpdate()
        // 批次号处理
        uniqueKey && this.detailSelect(uniqueKey, list, selectKey)
        // 表格高度自适应
        this.resizeTable()
      })
    },

    /**
     * @description: 根据省市区id组装省市区名称
     * @param {*} regionList
     * @param {*} provinceId
     * @param {*} cityId
     * @param {*} districtId
     * @return {*}
     */
    getRegionNames(regionList, provinceId, cityId, districtId) {
      let provinceName = ''
      let cityName = ''
      let districtName = ''

      // 找到省份
      const province = regionList.find(item => item.region_id === provinceId)
      if (province) {
        provinceName = province.region_name

        // 找到城市
        const city = province.children_list.find(item => item.region_id === cityId)
        if (city) {
          cityName = city.region_name

          // 找到区县
          const district = city.children_list.find(item => item.region_id === districtId)
          if (district) {
            districtName = district.region_name
          }
        }
      }

      return { provinceName, cityName, districtName }
    },

    /**
     * 提交表单数据。
     * 根据提交类型调用 API，保存或提交审批文档。
     * @param {Object} formData - 表单数据。
     * @param {number} submitParams.submitType - 提交类型，1 为保存，2为保存并提交审批。
     * @param {number} submitParams.FlowForm - 审批参数
     * @param {number} submitParams.docModel - 文档模型，用于指定数据模型。
     */
    async onSubmitForm(formData, submitParams = {}) {
      const { docModel, submitType, FlowForm, module } = submitParams
      const params = {
        docModel,
        formData: JSON.stringify({
          ...formData
        })
      }
      // 若其他参数为空则不传递
      FlowForm && Object.keys(FlowForm).length > 0 && this.$set(params, 'FlowForm', FlowForm)
      const apiParams = {
        module,
        params
      }

      try {
        this.submitSaveLoading = true
        const apiMethod =
              submitType === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'
        const response = await commonFormApis[apiMethod](apiParams)

        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else if (+response.data.res_status_code === 99099) {
          // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            dangerouslyUseHTMLString: true,
            type: 'error',
            message: response.data.res_message
          })
          this.$emit('submitCheckErrorFn', response.data) // 审核失败回调事件
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: error.message || '请求处理出错！'
        })
      } finally {
        this.submitSaveLoading = false
      }
    },

    /**
     * 检查用户权限。
     * 异步调用 API 以检查用户对于特定模块和文档的权限。
     * 根据返回的数据决定用户是否具有相应的操作权限。
     *
     * @param {number|string} detailId - 用于权限检查的明细项的标识符。
     * @param {string} modular_key - 指定模块的键，用于确定权限检查的具体模块。
     * @returns {Object|null} 返回包含权限信息的对象，如果请求失败或发生异常，则返回 null。
     */
    async onCheckUserPermission(detailId, modular_key) {
      try {
        const response = await CheckUserPower({
          biz_order_id: detailId,
          modular_key
        })

        if (+response.data.res_status_code === 0) {
          return response.data.res_content // 成功时返回数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          return null // 错误时返回null
        }
      } catch (error) {
        this.$message.error(
          'An error occurred while checking user permission.'
        )
        return null // 捕获异常时返回null
      }
    },

    /**
     * 提交审批流程。
     * 调用 API 以创建审批流程，处理提交审批的相关逻辑。
     * @param {string} module -  微服务名称。
     * @param {string} docModel - 文档模型标识。
     * @param {number|string} detailId - 明细表 id。
     * @param {Function} submitCheckCallback - 提交审核成功后的执行回调函数。
     */
    async onSubmitCheck(module, docModel, detailId, submitCheckCallback) {
      try {
        // 构建请求参数
        const params = {
          docModel,
          id: detailId
        }
        // 若其他参数为空则不传递
        this.FlowForm && Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
        const apiParams = {
          module,
          params
        }
        this.submitCheckLoading = true // 开始加载

        // 调用 API
        const res = await commonFormApis.CreateJJFlow(apiParams)
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          // 回调函数查询详情刷新页面
          typeof submitCheckCallback === 'function' && submitCheckCallback()
        } else if (+res.data.res_status_code === 99099) {
          // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            dangerouslyUseHTMLString: true,
            message: res.data.res_message,
            type: 'error'
          })
          this.$emit('submitCheckErrorFn', res.data)
        }
      } catch (error) {
        // 异常处理
        this.$message.error('请求处理出错')
        console.error('onSubmitCheck error:', error)
      } finally {
        this.submitCheckLoading = false // 确保结束加载状态
      }
    },

    /**
     * 执行审批操作。
     * 调用 API 接口执行审批操作，并处理响应。
     * 审批操作成功后可执行回调函数进行额外处理，如刷新页面。
     *
     * @param {string} module - 模块名称，用于指定 API 请求的上下文。
     * @param {string} docModel - 文档模型标识，用于 API 请求以确定操作的具体文档类型。
     * @param {Object} flowOperationData - 包含流程操作所需数据的对象。
     * @param {Function} successCheckCallback - 审批操作成功后的回调函数，用于执行额外的操作，如刷新数据。
     */
    async onSuccessCheck(
      module,
      docModel,
      flowOperationData,
      successCheckCallback
    ) {
      try {
        const params = {
          module: module,
          params: {
            docModel,
            ...flowOperationData
          }
        }

        const res = await commonFormApis.commonApprove(params)
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          if (typeof successCheckCallback === 'function') {
            successCheckCallback()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          setTimeout(() => {
            this.$refs.ApproveBtnGroup &&
                this.$refs.ApproveBtnGroup.closeModal()
          }, 3000)
        }
      } catch (error) {
        this.$message.error('审核过程中发生错误。')
        console.error('Error during the approve process:', error)
      }
    },

    /**
     * 执行驳回操作。
     * 调用 API 接口执行驳回操作，并处理响应。
     * 驳回操作成功后可执行回调函数进行额外处理，如刷新页面。
     *
     * @param {string} module - 模块名称，用于指定 API 请求的上下文。
     * @param {string} docModel - 文档模型标识，用于 API 请求以确定操作的具体文档类型。
     * @param {Object} flowOperationData - 包含流程操作所需数据的对象。
     * @param {Function} rejectCheckCallback - 审批操作成功后的回调函数，用于执行额外的操作，如刷新数据。
     */
    async onRejectCheck(
      module,
      docModel,
      flowOperationData,
      rejectCheckCallback
    ) {
      try {
        const params = {
          module: module,
          params: {
            docModel,
            ...flowOperationData
          }
        }

        const res = await commonFormApis.commonReject(params)

        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })

          if (typeof rejectCheckCallback === 'function') {
            rejectCheckCallback()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          setTimeout(() => {
            this.$refs.ApproveBtnGroup &&
                this.$refs.ApproveBtnGroup.closeModal()
          }, 3000)
        }
      } catch (error) {
        this.$message.error('驳回过程中发生错误。')
        console.error('Error during the approve process:', error)
      }
    },

    /**
     * 执行撤回操作。
     * 显示确认对话框，确认后调用 API 接口执行撤回操作。
     * 操作成功后可执行回调函数进行额外处理，如刷新页面。
     *
     * @param {string} module - 模块名称，用于指定 API 请求的上下文。
     * @param {string} docModel - 文档模型标识，用于 API 请求以确定操作的具体文档类型。
     * @param {number|string} detailId - 明细项的标识符，指定要撤回的具体对象。
     * @param {Function} onRevokeCheckCallback - 撤回操作成功后的回调函数，用于执行额外的操作，如刷新数据。
     */
    async onRevokeCheck(module, docModel, detailId, onRevokeCheckCallback) {
      try {
        await this.$confirm('确认撤回?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        this.isRevokeLoading = true
        const params = {
          module: module,
          params: {
            docModel,
            id: detailId
          }
        }

        const res = await commonFormApis.commonReCall(params)

        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '撤回成功！'
          })
          // 回调函数查询详情刷新页面
          typeof onRevokeCheckCallback === 'function' &&
                onRevokeCheckCallback()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        if (err !== 'cancel') {
          // 检查错误是否是因为取消操作
          console.error('撤回出错', err)
          this.$message.error('撤回操作出错')
        }
      } finally {
        this.isRevokeLoading = false
      }
    },

    /**
     * 单据删除。
     * 使用提供的参数调用 API，获取特定记录的数据。
     * @param {Object} params - API请求所需的参数。
     * @param {number} params.id - 需要获取数据的记录ID。
     * @param {string} params.docModel - 文档模型，用于指定数据模型。
     * @return {Object|null}
     */
    async DeleteSingleById(params) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const { module, ...restParams } = params
            CommonApis.DeleteDocumentById({
              module,
              params: restParams
            }).then((res) => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }
  }
}
