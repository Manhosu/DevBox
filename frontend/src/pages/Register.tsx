import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, Eye, EyeOff, Terminal, UserPlus } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const register = useAuthStore(state => state.register);
  
  const { register: registerField, handleSubmit, formState: { errors }, watch } = useForm<RegisterForm>();
  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    try {
      setIsLoading(true);
      setError('');
      
      console.log('🚀 Register: Iniciando processo de registro...');
      console.log('📝 Register: Dados do formulário:', { email: data.email, name: data.name });
      console.log('🔐 Register: Estado atual da auth:', {
        isAuthenticated: useAuthStore.getState().isAuthenticated,
        user: useAuthStore.getState().user,
        isLoading: useAuthStore.getState().isLoading
      });
      
      const success = await register(data.email, data.password, data.name);
      
      console.log('📊 Register: Resultado do registro:', success);
      console.log('🔐 Register: Estado após registro:', {
        isAuthenticated: useAuthStore.getState().isAuthenticated,
        user: useAuthStore.getState().user,
        isLoading: useAuthStore.getState().isLoading
      });
      
      if (success) {
        console.log('✅ Register: Registro bem-sucedido, aguardando atualização do estado...');
        
        // Aguardar a atualização do estado de autenticação
        let attempts = 0;
        const maxAttempts = 10;
        
        const checkAuthState = () => {
          const currentState = useAuthStore.getState();
          attempts++;
          
          console.log(`🔍 Register: Verificação ${attempts}/${maxAttempts}:`, {
            isAuthenticated: currentState.isAuthenticated,
            user: !!currentState.user,
            isLoading: currentState.isLoading
          });
          
          if (currentState.isAuthenticated && currentState.user && !currentState.isLoading) {
            console.log('✅ Register: Estado atualizado, redirecionando para dashboard...');
            navigate('/dashboard', { replace: true });
          } else if (attempts < maxAttempts) {
            setTimeout(checkAuthState, 500);
          } else {
            console.error('❌ Register: Timeout aguardando atualização do estado');
            // Forçar redirecionamento mesmo assim
            navigate('/dashboard', { replace: true });
          }
        };
        
        checkAuthState();
      } else {
        // O erro já foi definido no store
        const authError = useAuthStore.getState().error;
        console.error('❌ Register: Erro no registro:', authError);
        setError(authError || 'Erro ao criar conta');
      }
    } catch (err: any) {
      console.error('💥 Register: Erro inesperado no registro:', err);
      setError('Erro inesperado ao criar conta');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/" className="inline-flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center glow">
              <Code2 className="w-6 h-6 text-dark-900" />
            </div>
            <span className="text-2xl font-mono font-bold text-shadow">DevBox</span>
          </Link>
          <h1 className="text-3xl font-bold font-mono mb-2">Junte-se ao DevBox</h1>
          <p className="text-gray-400">Crie sua conta e centralize suas ferramentas</p>
          

        </motion.div>

        {/* Register Form */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center space-x-2 mb-6">
            <Terminal className="w-5 h-5 text-accent-500" />
            <span className="font-mono text-lg">Cadastro</span>
          </div>

          {error && (
            <motion.div 
              className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p className="text-red-400 text-sm">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Seu nome"
                {...registerField('name', { 
                  required: 'Nome é obrigatório',
                  minLength: {
                    value: 2,
                    message: 'Nome deve ter pelo menos 2 caracteres'
                  }
                })}
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="seu@email.com"
                {...registerField('email', { 
                  required: 'Email é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email inválido'
                  }
                })}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input w-full pr-12"
                  placeholder="********"
                  {...registerField('password', { 
                    required: 'Senha é obrigatória',
                    minLength: {
                      value: 6,
                      message: 'Senha deve ter pelo menos 6 caracteres'
                    }
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-accent-500 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Confirmar Senha</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="input w-full pr-12"
                  placeholder="********"
                  {...registerField('confirmPassword', { 
                    required: 'Confirmação de senha é obrigatória',
                    validate: value => value === password || 'As senhas não conferem'
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-accent-500 transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-dark-900 border-t-transparent" />
                  <span>Criando conta...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Criar Conta</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Já tem uma conta?{' '}
              <Link to="/login" className="text-accent-500 hover:text-accent-400 transition-colors">
                Faça login
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Terminal Effect */}
        <motion.div
          className="mt-8 font-mono text-sm text-gray-500 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <span className="text-accent-500">$</span> devbox register --new-user
        </motion.div>
      </div>
    </div>
  );
}