"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sparkles, Zap, Shield, Trash2, Plus, Play, AlertCircle } from "lucide-react"

interface Rule {
  id?: string
  name: string
  condition: string
  description: string
  active?: boolean
  createdAt?: string
}

interface Transaction {
  id: number
  amount: number
  type: string
  category: string
}

interface EvaluationResponse {
  matchedTransactions: Transaction[]
  ruleMatches: Record<string, Transaction[]>
  totalEvaluated: number
  totalMatched: number
}

const sampleTransactions: Transaction[] = [
  { id: 1, amount: 2500, type: "credit", category: "electronics" },
  { id: 2, amount: 120, type: "debit", category: "grocery" },
  { id: 3, amount: 800, type: "credit", category: "fashion" },
]

const sampleRules: Rule[] = [
  {
    name: "High Value Credit",
    condition: 'amount > 1000 && type == "credit"',
    description: "Matches credit transactions over $1000",
  },
  {
    name: "Electronics Purchase",
    condition: 'category == "electronics"',
    description: "Matches all electronics purchases",
  },
]

export default function RuleEnginePage() {
  const [rules, setRules] = useState<Rule[]>([])
  const [newRule, setNewRule] = useState<Rule>({ name: "", condition: "", description: "" })
  const [transactions, setTransactions] = useState<string>(JSON.stringify(sampleTransactions, null, 2))
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081/api"

  const fetchRules = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/rules`)

      if (!response.ok) {
        throw new Error(`Failed to fetch rules: HTTP ${response.status}`)
      }

      const data = await response.json()
      setRules(data.rules || [])
      setError(null)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to fetch rules"
      setError(`Backend connection error: ${errorMessage}. Make sure Spring Boot is running on port 8081.`)
    }
  }

  useEffect(() => {
    fetchRules()
  }, [])

  const handleAddRule = async () => {
    if (!newRule.name || !newRule.condition) {
      setError("Name and condition are required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE_URL}/rules`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([newRule]),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to add rule: HTTP ${response.status}`)
      }

      await fetchRules()
      setNewRule({ name: "", condition: "", description: "" })
      setError(null)
    } catch (err) {
      setError(
        `${err instanceof Error ? err.message : "Failed to add rule"}. Ensure the backend is running on port 8081.`,
      )
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteRule = async (id: string) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE_URL}/rules/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error(`Failed to delete rule: HTTP ${response.status}`)

      await fetchRules()
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete rule")
    } finally {
      setLoading(false)
    }
  }

  const handleEvaluate = async () => {
    setLoading(true)
    setError(null)

    try {
      const parsedTransactions = JSON.parse(transactions)

      const response = await fetch(`${API_BASE_URL}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactions: parsedTransactions }),
      })

      if (!response.ok) throw new Error(`Failed to evaluate transactions: HTTP ${response.status}`)

      const result = await response.json()
      setEvaluationResult(result)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to evaluate transactions")
    } finally {
      setLoading(false)
    }
  }

  const loadSampleData = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE_URL}/rules`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sampleRules),
      })

      if (!response.ok) throw new Error(`Failed to load sample rules: HTTP ${response.status}`)

      await fetchRules()
      setTransactions(JSON.stringify(sampleTransactions, null, 2))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sample data")
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Rule Engine Dashboard
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">Dynamic transaction evaluation powered by Spring Boot & SpEL</p>
      </motion.div>

      {error && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto mb-6">
          <div className="p-4 bg-destructive/10 border border-destructive rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-destructive">Error</p>
              <p className="text-sm text-destructive/80">{error}</p>
            </div>
            <Button
              onClick={() => setError(null)}
              variant="ghost"
              size="sm"
              className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto grid gap-6 lg:grid-cols-2"
      >
        <motion.div variants={itemVariants}>
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Sparkles className="w-5 h-5" />
                    Rule Management
                  </CardTitle>
                  <CardDescription>Create and manage evaluation rules</CardDescription>
                </div>
                <Button onClick={loadSampleData} variant="outline" size="sm" disabled={loading}>
                  <Plus className="w-4 h-4 mr-2" />
                  Load Sample
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name" className="text-foreground">
                    Rule Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="High Value Transaction"
                    value={newRule.name}
                    onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                    className="bg-muted/50 border-border"
                  />
                </div>
                <div>
                  <Label htmlFor="condition" className="text-foreground">
                    Condition (SpEL)
                  </Label>
                  <Input
                    id="condition"
                    placeholder='amount > 1000 && type == "credit"'
                    value={newRule.condition}
                    onChange={(e) => setNewRule({ ...newRule, condition: e.target.value })}
                    className="bg-muted/50 border-border font-mono text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="description" className="text-foreground">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what this rule checks for..."
                    value={newRule.description}
                    onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                    className="bg-muted/50 border-border resize-none"
                    rows={2}
                  />
                </div>
                <Button onClick={handleAddRule} disabled={loading} className="w-full bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Rule
                </Button>
              </div>

              <Separator className="bg-border" />

              <div className="space-y-2">
                <Label className="text-foreground">Active Rules ({rules.length})</Label>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                  <AnimatePresence mode="popLayout">
                    {rules.length === 0 ? (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-muted-foreground text-sm text-center py-8"
                      >
                        No rules added yet. Add your first rule above.
                      </motion.p>
                    ) : (
                      rules.map((rule, index) => (
                        <motion.div
                          key={rule.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          className="p-3 bg-muted/30 border border-border rounded-lg hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                                  {rule.name}
                                </Badge>
                              </div>
                              <code className="text-xs text-muted-foreground block truncate">{rule.condition}</code>
                              {rule.description && (
                                <p className="text-xs text-muted-foreground mt-1">{rule.description}</p>
                              )}
                            </div>
                            <Button
                              onClick={() => rule.id && handleDeleteRule(rule.id)}
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <Card className="border-secondary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-secondary">
                <Zap className="w-5 h-5" />
                Transaction Evaluation
              </CardTitle>
              <CardDescription>Evaluate transactions against active rules</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="transactions" className="text-foreground">
                  Transactions (JSON)
                </Label>
                <Textarea
                  id="transactions"
                  value={transactions}
                  onChange={(e) => setTransactions(e.target.value)}
                  className="bg-muted/50 border-border font-mono text-xs resize-none"
                  rows={10}
                  placeholder='[{"id": 1, "amount": 2500, "type": "credit", "category": "electronics"}]'
                />
              </div>
              <Button onClick={handleEvaluate} disabled={loading} className="w-full bg-secondary hover:bg-secondary/90">
                <Play className="w-4 h-4 mr-2" />
                {loading ? "Evaluating..." : "Evaluate Transactions"}
              </Button>
            </CardContent>
          </Card>

          <AnimatePresence>
            {evaluationResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card className="border-accent/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-accent">Evaluation Results</CardTitle>
                    <CardDescription>
                      {evaluationResult.totalMatched} of {evaluationResult.totalEvaluated} transactions matched
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                        <p className="text-sm text-muted-foreground">Total Evaluated</p>
                        <p className="text-2xl font-bold text-primary">{evaluationResult.totalEvaluated}</p>
                      </div>
                      <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                        <p className="text-sm text-muted-foreground">Matched</p>
                        <p className="text-2xl font-bold text-secondary">{evaluationResult.totalMatched}</p>
                      </div>
                    </div>

                    {Object.keys(evaluationResult.ruleMatches).length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-foreground">Matches by Rule</Label>
                        {Object.entries(evaluationResult.ruleMatches).map(([ruleName, matches], index) => (
                          <motion.div
                            key={ruleName}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-3 bg-muted/30 border border-border rounded-lg"
                          >
                            <p className="font-semibold text-sm text-foreground mb-2">{ruleName}</p>
                            <div className="space-y-1">
                              {matches.map((tx) => (
                                <div key={tx.id} className="text-xs text-muted-foreground flex justify-between">
                                  <span>
                                    ID: {tx.id} - {tx.category}
                                  </span>
                                  <span className="font-mono">${tx.amount}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}
